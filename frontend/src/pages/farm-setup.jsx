import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Leaf, MapPin } from 'lucide-react';
import { toast } from 'react-toastify';
import { farmService } from '../services/farmService';
import { useUnitStore } from '../stores/unitStore';
import { getDefaultUnitCode, getUnitsForCategory } from '../utils/unitConversion';
import '../styles/farm-setup.css';

const initial = { farmName: '', location: '', fieldName: '', fieldArea: '', areaUnit: '', mainCrops: '', soilType: '', waterAvailability: '', plantingDate: '', currentCropStage: 'Land Preparation' };
const stages = ['Land Preparation', 'Sowing/Planting', 'Germination', 'Vegetative', 'Flowering', 'Fruiting/Grain Filling', 'Maturity', 'Harvesting'];

export default function FarmSetup() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const groupedUnits = useUnitStore((state) => state.grouped);
  const loadUnits = useUnitStore((state) => state.loadUnits);
  const areaUnits = getUnitsForCategory(groupedUnits, 'area');

  useEffect(() => {
    loadUnits().then((grouped) => {
      const def = getDefaultUnitCode(grouped, 'area');
      if (def) setForm((current) => (current.areaUnit ? current : { ...current, areaUnit: def }));
    });
  }, [loadUnits]);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const next = (event) => { event.preventDefault(); if (!form.farmName.trim() || !form.location.trim()) return toast.warning('Enter your farm name and location first.'); setStep(2); };
  const submit = async (event) => {
    event.preventDefault();
    const required = ['fieldName', 'fieldArea', 'mainCrops', 'soilType', 'waterAvailability', 'plantingDate', 'currentCropStage'];
    if (required.some((key) => !String(form[key]).trim())) return toast.warning('Complete your first field details.');
    setSaving(true);
    try {
      await farmService.setupFarm({ farmName: form.farmName.trim(), location: form.location.trim(), fields: [{ ...form, fieldArea: Number(form.fieldArea), mainCrops: form.mainCrops.split(',').map((crop) => crop.trim()).filter(Boolean) }] });
      toast.success('Farm and first field created.');
      navigate('/dashboard', { replace: true });
    } catch (error) { toast.error(error.message || 'Unable to create your farm'); } finally { setSaving(false); }
  };
  return <main className="farm-setup"><section className="farm-setup__card ag-card"><span className="farm-setup__icon"><Leaf size={22} /></span><p className="ag-eyebrow">Getting started · Step {step} of 2</p><h1>{step === 1 ? 'Create your farm' : 'Add your first field'}</h1><p className="ag-page-sub">{step === 1 ? 'Give your farm a name and location so your records have a home.' : 'Add a field region to unlock crop distribution and farm analytics.'}</p>{step === 1 ? <form onSubmit={next}><label>Farm name<input autoFocus value={form.farmName} onChange={(e) => update('farmName', e.target.value)} placeholder="e.g. Green Valley Farm" /></label><label>Farm location<input value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="e.g. Nashik, Maharashtra" /></label><button className="ag-btn ag-btn--primary" type="submit">Continue to fields <ArrowRight size={16} /></button></form> : <form onSubmit={submit}><div className="farm-setup__grid"><label>Field name<input autoFocus value={form.fieldName} onChange={(e) => update('fieldName', e.target.value)} placeholder="North field" /></label><label>Area<input type="number" min="0.01" step="0.01" value={form.fieldArea} onChange={(e) => update('fieldArea', e.target.value)} /></label><label>Unit<select value={form.areaUnit} onChange={(e) => update('areaUnit', e.target.value)}>{areaUnits.map((u) => <option key={u.code} value={u.code}>{u.name}</option>)}</select></label><label>Crops<input value={form.mainCrops} onChange={(e) => update('mainCrops', e.target.value)} placeholder="Wheat, Rice" /></label><label>Soil type<input value={form.soilType} onChange={(e) => update('soilType', e.target.value)} /></label><label>Water availability<input value={form.waterAvailability} onChange={(e) => update('waterAvailability', e.target.value)} placeholder="Irrigated" /></label><label>Planting date<input type="date" value={form.plantingDate} onChange={(e) => update('plantingDate', e.target.value)} /></label><label>Current stage<select value={form.currentCropStage} onChange={(e) => update('currentCropStage', e.target.value)}>{stages.map((stage) => <option key={stage}>{stage}</option>)}</select></label></div><div className="farm-setup__actions"><button className="ag-btn ag-btn--ghost" type="button" onClick={() => setStep(1)}>Back</button><button className="ag-btn ag-btn--primary" type="submit" disabled={saving}>{saving ? 'Creating…' : 'Create farm & field'} <MapPin size={16} /></button></div></form>}</section></main>;
}
