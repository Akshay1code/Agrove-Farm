import { useEffect, useRef } from 'react';
import { Leaf } from 'lucide-react';
import { useFarmStore } from '../../stores/farmStore';
import './FarmTabs.css';

export default function FarmTabs({ farms = [] }) {
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);
  const setSelectedFarmId = useFarmStore((state) => state.setSelectedFarmId);
  const activeId = farms.some((farm) => farm._id === selectedFarmId) ? selectedFarmId : farms[0]?._id || '';
  const activeRef = useRef(null);
  useEffect(() => { if (activeId && activeId !== selectedFarmId) setSelectedFarmId(activeId); }, [activeId, selectedFarmId, setSelectedFarmId]);
  if (!farms.length) return <a className="farm-tabs__empty" href="/setup-farm"><Leaf size={15} /> Add your first farm</a>;
  if (farms.length === 1) return <div className="farm-tabs farm-tabs--single"><Leaf size={15} /><span>{farms[0].farmName}</span></div>;
  return <div className="farm-tabs" role="tablist" aria-label="Select farm">
    {farms.map((farm) => { const sameName = farms.filter((item) => item.farmName?.trim().toLowerCase() === farm.farmName?.trim().toLowerCase()).length > 1; return <button ref={farm._id === activeId ? activeRef : null} className={`farm-tabs__tab${farm._id === activeId ? ' is-active' : ''}`} key={farm._id} type="button" role="tab" aria-selected={farm._id === activeId} tabIndex={farm._id === activeId ? 0 : -1} onClick={() => setSelectedFarmId(farm._id)} onKeyDown={(event) => { const index = farms.findIndex((item) => item._id === farm._id); const next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % farms.length : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index - 1 + farms.length) % farms.length : event.key === 'Home' ? 0 : event.key === 'End' ? farms.length - 1 : index; if (next !== index && ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) { event.preventDefault(); setSelectedFarmId(farms[next]._id); activeRef.current?.focus(); } }}><Leaf size={14} /><span>{farm.farmName}{sameName && farm.location ? ` · ${farm.location}` : ''}</span>{farm.fieldCount !== undefined && <small>{farm.fieldCount}</small>}</button>; })}
  </div>;
}
