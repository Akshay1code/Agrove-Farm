import { NavLink, useLocation } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Download,
  Layers,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Radio,
  Sprout,
  Trash2,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { farmService } from '../services/farmService';
import { useUnitStore } from '../stores/unitStore';
import { convertValue, findUnit, formatMeasurement, getDefaultUnitCode, getUnitsForCategory } from '../utils/unitConversion';
import '../styles/myfields.css';

const CROP_STAGES = [
  'Land Preparation',
  'Sowing/Planting',
  'Germination',
  'Vegetative',
  'Flowering',
  'Fruiting/Grain Filling',
  'Maturity',
  'Harvesting',
];

/** Derive a tone/status label from the crop stage */
function stageStatus(stage) {
  const greenStages = ['Vegetative', 'Flowering', 'Fruiting/Grain Filling'];
  const warnStages  = ['Land Preparation', 'Sowing/Planting'];
  if (greenStages.includes(stage)) return { label: stage, tone: 'green' };
  if (warnStages.includes(stage))  return { label: stage, tone: 'amber' };
  if (stage === 'Harvesting')      return { label: 'Ready to Harvest', tone: 'green' };
  return { label: stage, tone: 'grey' };
}

/** Turn a field document into the shape the card UI expects */
function normaliseField(f, defaultAreaUnit = '') {
  return {
    id: f._id,
    name: f.fieldName,
    crops: f.mainCrops,
    crop: f.mainCrops.join(', '),
    soil: f.soilType,
    area: Number(f.fieldArea),
    areaUnit: f.areaUnit || defaultAreaUnit,
    waterAvailability: f.waterAvailability,
    plantingDate: f.plantingDate,
    currentCropStage: f.currentCropStage,
    photoUrl: f.photoUrl,
    status: stageStatus(f.currentCropStage),
  };
}

const EMPTY_FORM = {
  fieldName: '',
  fieldArea: '',
  areaUnit: '',
  mainCrops: '',
  soilType: '',
  waterAvailability: '',
  plantingDate: '',
  currentCropStage: '',
};

export default function MyFields() {
  const [farmData, setFarmData]     = useState(null);   // raw backend result
  const [fields, setFields]         = useState([]);
  const [loading, setLoading]       = useState(true);

  // Modal state
  const [showModal, setShowModal]   = useState(false);
  const [form, setForm]             = useState(EMPTY_FORM);
  const [saving, setSaving]         = useState(false);
  const [photoFile, setPhotoFile]   = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [showFarmEditor, setShowFarmEditor] = useState(false);
  const [farmForm, setFarmForm] = useState({ farmName: '', location: '' });
  const [savingFarm, setSavingFarm] = useState(false);
  const [showFieldMap, setShowFieldMap] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [displayUnit, setDisplayUnit] = useState('');
  const location = useLocation();
  const groupedUnits = useUnitStore((state) => state.grouped);
  const loadUnits = useUnitStore((state) => state.loadUnits);
  const areaUnits = getUnitsForCategory(groupedUnits, 'area');
  const defaultAreaUnit = getDefaultUnitCode(groupedUnits, 'area');
  const activeDisplayUnit = displayUnit || defaultAreaUnit;
  const displayUnitObj = findUnit(groupedUnits, 'area', activeDisplayUnit);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('new') === '1') setShowModal(true);
    if (params.get('map') === '1') setShowFieldMap(true);
  }, [location.search]);

  /* ─── Fetch on mount ───────────────────────────────────────────────────── */
  useEffect(() => {
    (async () => {
      try {
        const [grouped, data] = await Promise.all([loadUnits(), farmService.getFarm()]);
        const defUnit = getDefaultUnitCode(grouped, 'area');
        setDisplayUnit((prev) => prev || defUnit);
        setForm((prev) => (prev.areaUnit ? prev : { ...prev, areaUnit: defUnit }));
        setFarmData(data.result);
        if (data.result?.fields) {
          setFields(data.result.fields.map((f) => normaliseField(f, defUnit)));
        }
      } catch (err) {
        toast.error(err.message || 'Could not load farm data');
      } finally {
        setLoading(false);
      }
    })();
  }, [loadUnits]);

  /* ─── Derived tab list from actual crop names ──────────────────────────── */
  const filteredFields = useMemo(() => {
    return fields;
  }, [fields]);

  const totalDisplayArea = useMemo(
    () => formatMeasurement(
      fields.reduce((sum, f) => sum + convertValue(f.area, f.areaUnit, activeDisplayUnit, groupedUnits, 'area'), 0),
      2
    ),
    [fields, activeDisplayUnit, groupedUnits]
  );

  /* ─── Add field ────────────────────────────────────────────────────────── */
  const handleAddField = async (e) => {
    e.preventDefault();
    const requiredFields = ['fieldName', 'fieldArea', 'mainCrops', 'soilType', 'waterAvailability', 'plantingDate', 'currentCropStage'];
    if (requiredFields.some((key) => !String(form[key] ?? '').trim())) {
      toast.warning('Please fill up all fields.');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        fieldArea: parseFloat(form.fieldArea),
        mainCrops: form.mainCrops.split(',').map(c => c.trim()).filter(Boolean),
      };
      if (photoFile) {
        const upload = await farmService.uploadPhoto(photoFile, 'fields');
        payload.photoUrl = upload.result?.url;
        payload.photoPublicId = upload.result?.publicId;
      }
      const res = editingField ? await farmService.updateField(editingField.id, payload) : await farmService.addField(payload);
      const updated = res.result?.fields ?? [];
      setFields(updated.map((f) => normaliseField(f, defaultAreaUnit)));
      toast.success(editingField ? 'Field updated successfully!' : 'Field added successfully!');
      setShowModal(false);
      setForm({ ...EMPTY_FORM, areaUnit: defaultAreaUnit });
      setPhotoFile(null);
      setEditingField(null);
    } catch (err) {
      toast.error(err.message || 'Failed to add field');
    } finally {
      setSaving(false);
    }
  };
  const openEditField = (field) => { setEditingField(field); setForm({ fieldName: field.name, fieldArea: String(field.area), areaUnit: field.areaUnit || defaultAreaUnit, mainCrops: field.crops.join(', '), soilType: field.soil, waterAvailability: field.waterAvailability, plantingDate: String(field.plantingDate).slice(0, 10), currentCropStage: field.currentCropStage }); setShowModal(true); };

  const handleDeleteField = async (field) => {
    if (!window.confirm(`Delete ${field.name}?`)) return;
    try {
      const res = await farmService.deleteField(field.id);
      setFields((res.result?.fields || []).map((f) => normaliseField(f, defaultAreaUnit)));
      toast.success('Field deleted successfully.');
    } catch (err) { toast.error(err.message || 'Failed to delete field'); }
  };
  const handleDeleteFarm = async () => {
    if (!window.confirm(`Delete ${farmData?.farmName || 'this farm'} and all its fields? This cannot be undone.`)) return;
    try { await farmService.deleteFarm(); toast.success('Farm and all fields deleted.'); setFarmData(null); setFields([]); } catch (err) { toast.error(err.message || 'Failed to delete farm'); }
  };
  const handleEditFarm = () => { setFarmForm({ farmName: farmData?.farmName || '', location: farmData?.location || '' }); setShowFarmEditor(true); };
  const saveFarm = async (event) => { event.preventDefault(); if (!farmForm.farmName.trim()) { toast.warning('Enter a farm name.'); return; } setSavingFarm(true); try { const response = await farmService.updateFarm({ farmName: farmForm.farmName.trim(), location: farmForm.location.trim() }); setFarmData(response.result); setShowFarmEditor(false); toast.success('Farm details updated successfully.'); } catch (err) { toast.error(err.message || 'Failed to update farm'); } finally { setSavingFarm(false); } };

  /* ─── Render ────────────────────────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="mf mf--loading">
        <Loader2 size={32} className="mf__spinner" />
        <p>Loading your fields…</p>
      </div>
    );
  }

  if (!farmData?._id) {
    return (
      <div className="mf mf--empty-page">
        <header className="mf__head"><div><p className="mf__eyebrow">Farm Management</p><h1 className="ag-page-title mf__title">My Fields</h1><p className="ag-page-sub">Your registered fields will be organised here.</p></div></header>
        <section className="mf__setup-empty ag-card">
          <div className="mf__setup-icon"><Sprout size={34} strokeWidth={1.5} /></div>
          <h2>Add your farm before adding fields</h2>
          <p>Set up your farm first, then add fields with crop, soil, and planting details to start tracking your farmland.</p>
          <NavLink to="/setup-farm" className="ag-btn ag-btn--primary">Add your farm <Plus size={16} /></NavLink>
        </section>
      </div>
    );
  }

  return (
    <div className="mf">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="mf__head">
        <div>
          <p className="mf__eyebrow">
            {farmData?.farmName || 'My Farm'}
            <span>•</span>
            <em>{fields.length} Active Parcel{fields.length !== 1 ? 's' : ''}</em>
          </p>
          <h1 className="ag-page-title mf__title">My Fields</h1>
          <p className="ag-page-sub">
            Manage and monitor all registered parcels across your farm.
          </p>
        </div>

        <div className="mf__headright">
          <NavLink to="/setup-farm" className="ag-btn ag-btn--white">
            <Plus size={16} /> Add Another Farm
          </NavLink>
          <button type="button" className="ag-btn ag-btn--white" onClick={() => { if (!fields.length) { toast.info('There is no field data available to export.'); return; } farmService.exportFieldsCsv().then(() => toast.success('Field CSV downloaded.')).catch((err) => toast.error(err.message || 'Export failed')); }}>
            <Download size={16} /> Export
          </button>
          <span className="mf__acres">
            <Layers size={16} strokeWidth={2} />
            <strong>{totalDisplayArea}</strong> Total {displayUnitObj?.name || activeDisplayUnit}
            {areaUnits.length > 0 && (
              <select
                aria-label="Display area unit"
                value={activeDisplayUnit}
                onChange={(e) => setDisplayUnit(e.target.value)}
                style={{ marginLeft: 8, border: 'none', background: 'transparent', font: 'inherit', fontWeight: 600, color: 'inherit', cursor: 'pointer' }}
              >
                {areaUnits.map((u) => <option key={u.code} value={u.code}>{u.name}</option>)}
              </select>
            )}
          </span>
          <button
            type="button"
            className="ag-btn ag-btn--primary mf__add"
            onClick={() => { setEditingField(null); setForm({ ...EMPTY_FORM, areaUnit: defaultAreaUnit }); setShowModal(true); }}
          >
            <Plus size={17} strokeWidth={2.4} />
            Add Field
          </button>
          {farmData && <button type="button" className="ag-btn ag-btn--ghost mf__deletefarm" onClick={handleDeleteFarm}>Delete Farm</button>}
        </div>
      </header>

      {/* ── Filter bar ─────────────────────────────────────────────────── */}
      <section className="mf__farm ag-card"><div className="mf__farmicon"><MapPin size={21} /></div><div className="mf__farmcopy"><p className="mf__farmlabel">Your farmland</p><h2>{farmData?.farmName || 'My Farm'}</h2><p>{farmData?.location || 'Add your farm location'} · {fields.length} field{fields.length === 1 ? '' : 's'} registered · {totalDisplayArea} total {displayUnitObj?.name || activeDisplayUnit}</p></div><div className="mf__farmfields">{fields.slice(0, 4).map((field, index) => <span key={field.id}><b>{index + 1}</b>{field.name}</span>)}{fields.length > 4 && <span>+{fields.length - 4} more</span>}</div><button type="button" className="ag-btn ag-btn--white" onClick={handleEditFarm}>Edit Farm</button></section>

      {/* ── Grid ───────────────────────────────────────────────────────── */}
      <section className="mf__grid">
        {filteredFields.map((field) => (
          <article key={field.id} className="fcd ag-card" role="button" tabIndex="0" onClick={() => setSelectedField(field)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedField(field); } }}>
            {/* hero banner */}
            <figure className="fcd__figure fcd__figure--plain">
              {field.photoUrl ? <img className="fcd__photo" src={field.photoUrl} alt={`${field.name} field`} /> : <div className="fcd__banner">
                <Sprout size={36} strokeWidth={1.4} />
              </div>}
              <span className={`fcd__status fcd__status--${field.status.tone}`}>
                <i aria-hidden="true" />
                {field.status.label}
              </span>
            </figure>

            <div className="fcd__acres"><strong>{formatMeasurement(convertValue(field.area, field.areaUnit, activeDisplayUnit, groupedUnits, 'area'), 2)}</strong> {displayUnitObj?.name || activeDisplayUnit}</div>

            <div className="fcd__body">
              <header className="fcd__head">
                <h2 className="fcd__name">{field.name}</h2>
                <div className="fcd__tools">
                  <button type="button" aria-label={`Edit ${field.name}`} onClick={(event) => { event.stopPropagation(); openEditField(field); }}>
                    <Pencil size={15} strokeWidth={1.9} />
                  </button>
                  <button
                    type="button"
                    className="fcd__del"
                    aria-label={`Delete ${field.name}`}
                    onClick={(event) => { event.stopPropagation(); handleDeleteField(field); }}
                  >
                    <Trash2 size={15} strokeWidth={1.9} />
                  </button>
                </div>
              </header>

              <p className="fcd__meta">
                <strong>{field.crop}</strong>
                <span>•</span>
                {field.soil}
              </p>

              <div className="fcd__stats">
                <div className="fstat">
                  <p className="fstat__label">Water</p>
                  <p className="fstat__value">
                    {field.waterAvailability}
                    <em className="fstat__note">
                      <Check size={11} strokeWidth={3} />
                      Available
                    </em>
                  </p>
                </div>

                <span className="fcd__statdiv" aria-hidden="true" />

                <div className="fstat">
                  <p className="fstat__label">Planting Date</p>
                  <p className="fstat__value">
                    {new Date(field.plantingDate).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <footer className="fcd__foot">
                <span className="fcd__telemetry">
                  <Radio size={14} strokeWidth={2} />
                  Stage: {field.currentCropStage}
                </span>
              </footer>
            </div>
          </article>
        ))}

        {filteredFields.length === 0 && !loading && (
          <div className="mf__empty">
            <Sprout size={36} strokeWidth={1.3} />
            <p>
              {fields.length === 0
                ? 'No fields added yet. Click "Add Field" to get started.'
                : 'No parcels match the current filters.'}
            </p>
          </div>
        )}
      </section>

      {/* ── Add Field Modal ─────────────────────────────────────────────── */}
      {showFarmEditor && <div className="mf__modal-backdrop" onClick={() => setShowFarmEditor(false)}><form className="mf__modal farm-editor" onSubmit={saveFarm} onClick={(event) => event.stopPropagation()}><h2 className="mf__modal-title">Edit Farm Details</h2><label className="mf__field"><span>Farm name *</span><input value={farmForm.farmName} onChange={(event) => setFarmForm({ ...farmForm, farmName: event.target.value })} /></label><label className="mf__field"><span>Farm location</span><input value={farmForm.location} onChange={(event) => setFarmForm({ ...farmForm, location: event.target.value })} placeholder="District, state or village" /></label><div className="mf__modal-actions"><button type="button" className="ag-btn ag-btn--ghost" onClick={() => setShowFarmEditor(false)}>Cancel</button><button type="submit" className="ag-btn ag-btn--primary" disabled={savingFarm}>{savingFarm ? 'Saving…' : 'Save Farm Details'}</button></div></form></div>}
      {showFieldMap && <div className="mf__modal-backdrop" onClick={() => setShowFieldMap(false)}><section className="mf__modal field-map-modal" onClick={(event) => event.stopPropagation()}><div className="mf__modal-title-row"><h2 className="mf__modal-title">Field Map</h2><button type="button" className="mf__close" onClick={() => setShowFieldMap(false)} aria-label="Close field map">×</button></div><p className="mf__modal-sub">{farmData?.farmName || 'Your farm'} · {fields.length} registered field{fields.length === 1 ? '' : 's'}</p><div className="field-map-modal__grid">{fields.map((field) => <article key={field.id} className="field-map-modal__item"><div><strong>{field.name}</strong><span>{formatMeasurement(convertValue(field.area, field.areaUnit, activeDisplayUnit, groupedUnits, 'area'), 2)} {displayUnitObj?.symbol || activeDisplayUnit} · {field.crop}</span></div><em>{field.currentCropStage}</em></article>)}{!fields.length && <p>No fields added yet.</p>}</div></section></div>}
      {selectedField && (
        <div className="mf__modal-backdrop" onClick={() => setSelectedField(null)}>
          <section className="mf__modal field-detail-modal" role="dialog" aria-modal="true" aria-labelledby="field-detail-title" onClick={(event) => event.stopPropagation()}>
            <div className="mf__modal-title-row">
              <div>
                <h2 id="field-detail-title" className="mf__modal-title">{selectedField.name}</h2>
                <p className="mf__modal-sub">Complete field details</p>
              </div>
              <button type="button" className="mf__close" onClick={() => setSelectedField(null)} aria-label="Close field details">×</button>
            </div>
            <div className="field-detail-grid">
              <div>
                <span>Area</span>
                <strong>
                  {formatMeasurement(convertValue(selectedField.area, selectedField.areaUnit, activeDisplayUnit, groupedUnits, 'area'), 4)} {displayUnitObj?.name || activeDisplayUnit}
                  {selectedField.areaUnit !== activeDisplayUnit && (
                    <small style={{ display: 'block', fontWeight: 400, opacity: 0.75 }}>
                      Stored: {selectedField.area} {findUnit(groupedUnits, 'area', selectedField.areaUnit)?.name || selectedField.areaUnit}
                    </small>
                  )}
                </strong>
              </div>
              <div><span>Crop</span><strong>{selectedField.crop}</strong></div>
              <div><span>Soil type</span><strong>{selectedField.soil}</strong></div>
              <div><span>Water availability</span><strong>{selectedField.waterAvailability}</strong></div>
              <div><span>Planting date</span><strong>{new Date(selectedField.plantingDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</strong></div>
              <div><span>Current stage</span><strong>{selectedField.currentCropStage}</strong></div>
            </div>
            <div className="mf__modal-actions">
              <button type="button" className="ag-btn ag-btn--ghost" onClick={() => { setSelectedField(null); openEditField(selectedField); }}>Edit field</button>
              <button type="button" className="ag-btn ag-btn--primary" onClick={() => setSelectedField(null)}>Close</button>
            </div>
          </section>
        </div>
      )}
      {showModal && (
        <div className="mf__modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="mf__modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="mf__modal-title">{editingField ? 'Edit Field' : 'Add a New Field'}</h2>

            <form className="mf__modal-form" onSubmit={handleAddField}>
              <label className="mf__field mf__field--full">Field photo (optional)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} /></label><div className="mf__modal-grid">
                <label className="mf__field">
                  <span>Field Name *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. North Sector A"
                    value={form.fieldName}
                    onChange={e => setForm(p => ({ ...p, fieldName: e.target.value }))}
                  />
                </label>

                <label className="mf__field">
                  <span>Field Area *</span>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    required
                    placeholder="e.g. 45"
                    value={form.fieldArea}
                    onChange={e => setForm(p => ({ ...p, fieldArea: e.target.value }))}
                  />
                </label>

                <label className="mf__field">
                  <span>Area Unit</span>
                  <select
                    value={form.areaUnit}
                    onChange={e => setForm(p => ({ ...p, areaUnit: e.target.value }))}
                  >
                    {areaUnits.map((u) => (
                      <option key={u.code} value={u.code}>{u.name}</option>
                    ))}
                  </select>
                </label>

                <label className="mf__field">
                  <span>Main Crops * <small>(comma separated)</small></span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wheat, Rice"
                    value={form.mainCrops}
                    onChange={e => setForm(p => ({ ...p, mainCrops: e.target.value }))}
                  />
                </label>

                <label className="mf__field">
                  <span>Soil Type *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Loamy Silt"
                    value={form.soilType}
                    onChange={e => setForm(p => ({ ...p, soilType: e.target.value }))}
                  />
                </label>

                <label className="mf__field">
                  <span>Water Availability *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Canal, Borewell"
                    value={form.waterAvailability}
                    onChange={e => setForm(p => ({ ...p, waterAvailability: e.target.value }))}
                  />
                </label>

                <label className="mf__field">
                  <span>Planting Date *</span>
                  <input
                    type="date"
                    required
                    value={form.plantingDate}
                    onChange={e => setForm(p => ({ ...p, plantingDate: e.target.value }))}
                  />
                </label>

                <label className="mf__field">
                  <span>Current Crop Stage *</span>
                  <select
                    required
                    value={form.currentCropStage}
                    onChange={e => setForm(p => ({ ...p, currentCropStage: e.target.value }))}
                  >
                    <option value="">Select stage…</option>
                    {CROP_STAGES.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mf__modal-actions">
                <button
                  type="button"
                  className="ag-btn ag-btn--ghost"
                  onClick={() => { setShowModal(false); setEditingField(null); setForm({ ...EMPTY_FORM, areaUnit: defaultAreaUnit }); }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ag-btn ag-btn--primary"
                  disabled={saving}
                >
                  {saving ? <Loader2 size={16} className="mf__spinner" /> : <Plus size={16} />}
                  {saving ? 'Saving…' : (editingField ? 'Save Changes' : 'Add Field')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
