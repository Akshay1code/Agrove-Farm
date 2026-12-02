import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Download, Pencil, Plus, Sprout, Trash2, X } from 'lucide-react';
import { toast } from 'react-toastify';
import '../styles/records.css';
import { taskService } from '../services/taskService';
import { farmService } from '../services/farmService';
import { useUnitStore } from '../stores/unitStore';
import { getDefaultUnitCode, getUnitsForCategory } from '../utils/unitConversion';
import { NavLink, useLocation } from 'react-router-dom';

const TYPES = ['landPreparation', 'sowing', 'irrigation', 'fertiliser', 'pesticide', 'harvest'];
const PERIODS = ['all', 'daily', 'weekly', 'monthly', 'yearly'];
const STAGES = ['Land Preparation', 'Sowing/Planting', 'Germination', 'Vegetative', 'Flowering', 'Fruiting/Grain Filling', 'Maturity', 'Harvesting'];
const LABELS = { all: 'All Activities', landPreparation: 'Land Preparation', sowing: 'Sowing / Planting', irrigation: 'Irrigation', fertiliser: 'Fertiliser Application', pesticide: 'Pesticide Application', harvest: 'Harvesting', daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' };
const PERIOD_LABELS = { all: 'All Time', daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' };
const CATEGORIES = ['Seeds', 'Fertilisers', 'Pesticides', 'Labour', 'Machinery Rental', 'Fuel / Diesel', 'Electricity', 'Irrigation', 'Transportation', 'Packaging', 'Maintenance', 'Other'];
const emptyForm = () => ({ type: 'irrigation', field: '', date: new Date().toISOString().slice(0, 10), notes: '', details: {}, expenses: [] });
const normalizeActivityType = (value) => String(value || '').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[\s_-]+/g, '');
const activityTypeMatches = (value, filter) => {
  const actual = normalizeActivityType(value);
  const selected = normalizeActivityType(filter);
  if (actual === selected) return true;
  if (selected === 'harvest' && actual === 'harvesting') return true;
  if (selected === 'harvesting' && actual === 'harvest') return true;
  return false;
};
const toFormActivityType = (value) => {
  const normalized = normalizeActivityType(value);
  const aliases = {
    landpreparation: 'landPreparation',
    sowing: 'sowing',
    sowingplanting: 'sowing',
    irrigation: 'irrigation',
    fertiliser: 'fertiliser',
    fertilizer: 'fertiliser',
    pesticide: 'pesticide',
    harvest: 'harvest',
    harvesting: 'harvest',
  };
  return aliases[normalized] || 'irrigation';
};

function DetailFields({ type, details, setDetails, groupedUnits }) {
  const update = (key, value) => setDetails({ ...details, [key]: value });
  const input = (key, label, placeholder = '') => <label className="mf__field"><span>{label}</span><input value={details[key] || ''} placeholder={placeholder} onChange={(e) => update(key, e.target.value)} /></label>;
  const massUnits = getUnitsForCategory(groupedUnits, 'mass');
  const volumeUnits = getUnitsForCategory(groupedUnits, 'volume');
  const unitSelect = (key, label, options) => (
    <label className="mf__field">
      <span>{label}</span>
      <select value={details[key] || ''} onChange={(e) => update(key, e.target.value)}>
        <option value="">Select unit</option>
        {options.map((u) => <option key={u.code} value={u.code}>{u.name} ({u.symbol})</option>)}
      </select>
    </label>
  );
  const fields = { landPreparation: ['method|Preparation method', 'machinery|Machinery / equipment used', 'duration|Duration of work'], sowing: ['crop|Crop being planted', 'seedVariety|Seed variety (optional)', 'seedQuantity|Seed quantity', 'sowingMethod|Sowing method (optional)'], irrigation: ['method|Watering method', 'waterQuantity|Water quantity (optional)', 'duration|Duration (optional)'], fertiliser: ['name|Fertiliser name / type', 'quantity|Quantity applied', 'unit|Unit of measurement', 'method|Application method (optional)'], pesticide: ['name|Pesticide name / type', 'quantity|Quantity applied', 'target|Target pest / disease', 'method|Application method (optional)'], harvest: ['quantity|Harvested quantity / yield', 'unit|Unit of measurement', 'quality|Crop quality (optional)'] }[type];
  return (
    <div className="activity-form__section">
      <h3>{LABELS[type]} Details</h3>
      <div className="mf__modal-grid">
        {fields.map((item) => {
          const [key, label] = item.split('|');
          if (key === 'unit' && type === 'harvest') return <span key={key}>{unitSelect(key, label, massUnits)}</span>;
          if (key === 'unit' && type === 'fertiliser') return <span key={key}>{unitSelect(key, label, [...massUnits, ...volumeUnits])}</span>;
          return <span key={key}>{input(key, label)}</span>;
        })}
      </div>
    </div>
  );
}

function ExpenseRows({ expenses, setExpenses }) {
  const total = expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const update = (index, key, value) => setExpenses((current) => current.map((item, i) => i === index ? { ...item, [key]: value } : item));
  return <div className="activity-form__section"><div className="activity-form__sectionhead"><div><h3>Expense Breakdown</h3><p>Add only expenses that actually occurred.</p></div><button type="button" className="ag-btn ag-btn--white" onClick={() => setExpenses([...expenses, { category: 'Other', description: '', amount: '' }])}><Plus size={15} /> Add Expense</button></div>{expenses.map((expense, index) => <div className="expense-row" key={index}><select value={expense.category} onChange={(e) => update(index, 'category', e.target.value)}>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select><input placeholder="Resource / description" value={expense.description} onChange={(e) => update(index, 'description', e.target.value)} /><input type="number" min="0" placeholder="Amount ₹" value={expense.amount} onChange={(e) => update(index, 'amount', e.target.value)} /><button type="button" aria-label="Remove expense" onClick={() => setExpenses(expenses.filter((_, i) => i !== index))}><X size={16} /></button></div>)}<div className="expense-total">Total Activity Cost <strong>₹{total.toLocaleString('en-IN')}</strong></div></div>;
}

export default function Records() {
  const [period, setPeriod] = useState('all');
  const location = useLocation();
  const [activities, setActivities] = useState([]); const [fields, setFields] = useState([]); const [hasFarm, setHasFarm] = useState(false); const [kind, setKind] = useState('all'); const [query, setQuery] = useState(''); const [form, setForm] = useState({ ...emptyForm(), farmStage: STAGES[0] }); const [editing, setEditing] = useState(null); const [open, setOpen] = useState(false); const [saving, setSaving] = useState(false);
  const groupedUnits = useUnitStore((state) => state.grouped);
  const loadUnits = useUnitStore((state) => state.loadUnits);
  const defaultMassUnit = getDefaultUnitCode(groupedUnits, 'mass');
  const load = async () => { try { const [, tasks, farm] = await Promise.all([loadUnits(), taskService.getTasks(), farmService.getFarm()]); setActivities(tasks.result || []); setHasFarm(Boolean(farm.result?._id)); const nextFields = farm.result?.fields || []; setFields(nextFields); if (!form.field && nextFields[0]) setForm((current) => ({ ...current, field: nextFields[0]._id })); } catch (error) { toast.error(error.message || 'Unable to load activities'); } };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (new URLSearchParams(location.search).get('new') === '1') setOpen(true); }, [location.search]);
  const rows = useMemo(() => activities.filter((item) => { const date = new Date(item.date); const now = new Date(); const start = new Date(now); if (period === 'daily') start.setHours(0, 0, 0, 0); if (period === 'weekly') { start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 6); } if (period === 'monthly') { start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 29); } if (period === 'yearly') { start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 364); } const periodMatch = period === 'all' || (date >= start && date <= now); const typeMatch = kind === 'all' || activityTypeMatches(item.type, kind); return periodMatch && typeMatch && (!query.trim() || `${item.type} ${item.notes} ${item.field?.fieldName}`.toLowerCase().includes(query.trim().toLowerCase())); }), [activities, kind, query, period]);
  const submit = async (event) => {
    event.preventDefault();
    if (saving) return;
    if (!form.field || !form.date || !form.type) return toast.warning('Please fill in the farm, field, activity type and date.');
    const rawExpenses = form.expenses || [];
    if (rawExpenses.some((expense) => !expense.category || expense.amount === '' || expense.amount === null || expense.amount === undefined || !Number.isFinite(Number(expense.amount)) || Number(expense.amount) < 0)) {
      return toast.warning('Enter a valid non-negative amount for every expense or remove the empty expense row.');
    }
    const expenses = rawExpenses.map((expense) => ({ ...expense, amount: Number(expense.amount) }));
    setSaving(true);
    try {
      const payload = {
        ...form,
        expenses,
        totalExpense: expenses.reduce((sum, expense) => sum + expense.amount, 0),
        ...(form.type === 'harvest' && form.details?.quantity !== '' && form.details?.quantity !== undefined
          ? { yieldAmount: Number(form.details.quantity), yieldUnit: form.details.unit || defaultMassUnit }
          : {}),
      };
      await (editing ? taskService.updateTask(editing, payload) : taskService.createTask(payload));
      toast.success(editing ? 'Activity updated.' : 'Activity recorded.');
      setOpen(false);
      setEditing(null);
      setForm({ ...emptyForm(), farmStage: STAGES[0], field: fields[0]?._id || '' });
      await load();
    } catch (error) {
      toast.error(error.message || 'Unable to save activity');
    } finally {
      setSaving(false);
    }
  };
  const edit = (item) => {
    setEditing(item._id);
    const details = { ...(item.details || {}) };
    if (item.type === 'harvest') {
      if (details.quantity === undefined && (item.yieldAmount !== undefined || item.yieldKg !== undefined)) {
        details.quantity = String(item.yieldAmount ?? item.yieldKg ?? '');
      }
      if (!details.unit && (item.yieldUnit || item.yieldKg !== undefined)) {
        details.unit = item.yieldUnit || defaultMassUnit;
      }
    }
    setForm({ type: toFormActivityType(item.type), farmStage: item.farmStage || STAGES[0], field: item.field?._id || item.field, date: new Date(item.date).toISOString().slice(0, 10), notes: item.notes || '', details, expenses: item.expenses || [] });
    setOpen(true);
  };
  const remove = async (id) => { if (!window.confirm('Delete this activity?')) return; try { await taskService.deleteTask(id); toast.success('Activity deleted.'); await load(); } catch (error) { toast.error(error.message || 'Unable to delete activity'); } };
  if (!hasFarm) return <div className="rec rec--empty-page"><header className="rec__head"><div><p className="ag-eyebrow">Farm Management · Activity Tracking</p><h1 className="ag-page-title rec__title">Log Activity</h1><p className="ag-page-sub">Record field work, resources and expenses by activity.</p></div></header><section className="rec__setup-empty ag-card"><Sprout size={34} strokeWidth={1.5} /><h2>Set up your farm to log activities</h2><p>Once your farm and first field are added, you can record irrigation, sowing, costs, harvests, and other field work here.</p><NavLink to="/setup-farm" className="ag-btn ag-btn--primary">Add your farm <Plus size={16} /></NavLink></section></div>;
  return <div className="rec"><header className="rec__head"><div><p className="ag-eyebrow">Farm Management · Activity Tracking</p><h1 className="ag-page-title rec__title">Log Activity</h1><p className="ag-page-sub">Record field work, resources and expenses by activity.</p></div><button type="button" className="ag-btn ag-btn--primary" onClick={() => { setEditing(null); setForm({ ...emptyForm(), field: fields[0]?._id || '' }); setOpen(true); }}><Plus size={17} /> Log Activity</button></header><section className="rec__toolbar ag-card"><input className="ag-search rec__search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search activities..." /><button type="button" className="ag-btn ag-btn--white" onClick={() => taskService.exportActivitiesCsv().then(() => toast.success('Activity log downloaded.')).catch((e) => toast.error(e.message))}><Download size={16} /> Export Log</button><div className="rec__filters"><label className="rec__select"><span className="sr-only">Filter by activity</span><select value={kind} onChange={(e) => setKind(e.target.value)}>{['all', ...TYPES].map((type) => <option value={type} key={type}>{type === 'all' ? `All (${activities.length})` : LABELS[type]}</option>)}</select><ChevronDown size={15} aria-hidden="true" /></label><label className="rec__select"><span className="sr-only">Filter by period</span><select value={period} onChange={(e) => setPeriod(e.target.value)}>{PERIODS.map((value) => <option value={value} key={value}>{PERIOD_LABELS[value]}</option>)}</select><ChevronDown size={15} aria-hidden="true" /></label></div></section><section className="rec__table ag-card">{rows.map((item) => <div className="trow" key={item._id}><div className="tcell tcell--op"><strong>{LABELS[item.type] || item.type}</strong><small>{new Date(item.date).toLocaleDateString()}</small></div><div className="tcell">{item.field?.fieldName || 'Field'}</div><div className="tcell tcell--note">{item.notes || 'No description recorded.'}{item.totalExpense ? ` · ₹${item.totalExpense}` : ''}</div><div className="tcell tcell--actions"><button type="button" onClick={() => edit(item)}><Pencil size={16} /></button><button type="button" className="tcell__del" onClick={() => remove(item._id)}><Trash2 size={16} /></button></div></div>)}{!rows.length && <p className="rec__empty">No activities match the current filters.</p>}</section>{open && <div className="mf__modal-backdrop" onClick={() => setOpen(false)}><form className="mf__modal activity-form" onSubmit={submit} onClick={(e) => e.stopPropagation()}><h2 className="mf__modal-title">{editing ? 'Edit Activity' : 'Log Activity'}</h2><div className="mf__modal-grid"><label className="mf__field"><span>Farm / field *</span><select value={form.field} onChange={(e) => setForm({ ...form, field: e.target.value })}><option value="">Select field</option>{fields.map((field) => <option value={field._id} key={field._id}>{field.fieldName}</option>)}</select></label><label className="mf__field"><span>Activity type *</span><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, details: {} })}>{TYPES.map((type) => <option value={type} key={type}>{LABELS[type]}</option>)}</select></label><label className="mf__field"><span>Activity date *</span><input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label><label className="mf__field" style={{ gridColumn: '1 / -1' }}><span>Activity description / notes</span><textarea rows="3" placeholder="What happened in the field?" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label></div><DetailFields type={form.type} details={form.details} setDetails={(details) => setForm({ ...form, details })} groupedUnits={groupedUnits} /><ExpenseRows expenses={form.expenses} setExpenses={(updater) => setForm((current) => ({ ...current, expenses: typeof updater === 'function' ? updater(current.expenses || []) : updater }))} /><div className="mf__modal-actions"><button type="button" className="ag-btn ag-btn--ghost" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="ag-btn ag-btn--primary" disabled={saving}>{saving ? 'Saving…' : 'Save Activity'}</button></div></form></div>}</div>;
}
