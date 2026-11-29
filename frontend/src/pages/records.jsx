import { useEffect, useMemo, useState } from 'react';
import { Download, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import '../styles/records.css';
import { taskService } from '../services/taskService';
import { farmService } from '../services/farmService';

const TYPES = ['sowing', 'irrigation', 'pesticide', 'fertiliser', 'harvest'];
const LABELS = { sowing: 'Sowing', irrigation: 'Irrigation', pesticide: 'Pesticide', fertiliser: 'Fertiliser', harvest: 'Harvest' };
const emptyForm = { type: 'irrigation', field: '', date: new Date().toISOString().slice(0, 10), notes: '', yieldKg: '' };

export default function Records() {
  const [activities, setActivities] = useState([]);
  const [fields, setFields] = useState([]);
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);

  const load = async () => {
    try {
      const [tasks, farm] = await Promise.all([taskService.getTasks(), farmService.getFarm()]);
      setActivities(tasks.result || []);
      const nextFields = farm.result?.fields || [];
      setFields(nextFields);
      if (!form.field && nextFields[0]) setForm((current) => ({ ...current, field: nextFields[0]._id }));
    } catch (error) { toast.error(error.message || 'Unable to load activities'); }
  };
  useEffect(() => { load(); }, []);

  const rows = useMemo(() => activities.filter((item) => {
    const text = [item.type, item.notes, item.field?.fieldName].join(' ').toLowerCase();
    return (kind === 'all' || item.type === kind) && (!query.trim() || text.includes(query.trim().toLowerCase()));
  }), [activities, kind, query]);

  const submit = async (event) => {
    event.preventDefault();
    if (!form.field || !form.date || !form.type) return toast.warning('Please fill up all fields.');
    try {
      const payload = { ...form, yieldKg: form.yieldKg ? Number(form.yieldKg) : undefined };
      if (editing) await taskService.updateTask(editing, payload); else await taskService.createTask(payload);
      toast.success(editing ? 'Activity updated.' : 'Activity recorded.');
      setOpen(false); setEditing(null); setForm({ ...emptyForm, field: fields[0]?._id || '' }); await load();
    } catch (error) { toast.error(error.message || 'Unable to save activity'); }
  };

  const edit = (item) => { setEditing(item._id); setForm({ type: item.type, field: item.field?._id || item.field, date: new Date(item.date).toISOString().slice(0, 10), notes: item.notes || '', yieldKg: item.yieldKg || '' }); setOpen(true); };
  const remove = async (id) => { if (!window.confirm('Delete this activity?')) return; try { await taskService.deleteTask(id); toast.success('Activity deleted.'); await load(); } catch (error) { toast.error(error.message || 'Unable to delete activity'); } };

  return <div className="rec">
    <header className="rec__head"><div><p className="ag-eyebrow">Field Ledger</p><h1 className="ag-page-title rec__title">Activity Records</h1><p className="ag-page-sub">Track sowing, irrigation, pesticide, fertiliser and harvest activity by field.</p></div><button type="button" className="ag-btn ag-btn--primary" onClick={() => { setEditing(null); setOpen(true); }}><Plus size={17} /> Log Activity</button></header>
    <section className="rec__toolbar ag-card"><div className="rec__toolbartop"><input className="ag-search rec__search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search activities..." /><button type="button" className="ag-btn ag-btn--white" onClick={() => taskService.exportActivitiesCsv().then(() => toast.success('Activity CSV downloaded.')).catch((error) => toast.error(error.message || 'Export failed'))}><Download size={16} /> Export Log</button></div><div className="ag-pills rec__pills"><button type="button" className="ag-pill" aria-pressed={kind === 'all'} onClick={() => setKind('all')}>All ({activities.length})</button>{TYPES.map((type) => <button type="button" className="ag-pill" key={type} aria-pressed={kind === type} onClick={() => setKind(type)}>{LABELS[type]}</button>)}</div></section>
    <section className="rec__table ag-card">{rows.map((item) => <div className="trow" key={item._id}><div className="tcell tcell--op"><strong>{LABELS[item.type]}</strong><small>{new Date(item.date).toLocaleDateString()}</small></div><div className="tcell">{item.field?.fieldName || 'Field'}</div><div className="tcell tcell--note">{item.notes || 'No notes recorded.'}{item.yieldKg ? ` · ${item.yieldKg} kg` : ''}</div><div className="tcell tcell--actions"><button type="button" aria-label="Edit activity" onClick={() => edit(item)}><Pencil size={16} /></button><button type="button" aria-label="Delete activity" className="tcell__del" onClick={() => remove(item._id)}><Trash2 size={16} /></button></div></div>)}{!rows.length && <p className="rec__empty">No activities match the current filters.</p>}</section>
    {open && <div className="mf__modal-backdrop" onClick={() => setOpen(false)}><form className="mf__modal" role="dialog" aria-modal="true" onSubmit={submit} onClick={(event) => event.stopPropagation()}><h2 className="mf__modal-title">{editing ? 'Edit Activity' : 'Log Activity'}</h2><div className="mf__modal-grid"><label className="mf__field"><span>Activity *</span><select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>{TYPES.map((type) => <option key={type} value={type}>{LABELS[type]}</option>)}</select></label><label className="mf__field"><span>Field *</span><select value={form.field} onChange={(event) => setForm({ ...form, field: event.target.value })}><option value="">Select field</option>{fields.map((field) => <option key={field._id} value={field._id}>{field.fieldName}</option>)}</select></label><label className="mf__field"><span>Date *</span><input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></label><label className="mf__field"><span>Yield (kg)</span><input type="number" min="0" value={form.yieldKg} onChange={(event) => setForm({ ...form, yieldKg: event.target.value })} /></label><label className="mf__field" style={{ gridColumn: '1 / -1' }}><span>Notes</span><textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} rows="4" /></label></div><div className="mf__modal-actions"><button type="button" className="ag-btn ag-btn--ghost" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="ag-btn ag-btn--primary">Save Activity</button></div></form></div>}
  </div>;
}
