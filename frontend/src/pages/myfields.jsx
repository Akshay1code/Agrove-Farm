import { useMemo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Flame,
  Layers,
  Pencil,
  Plus,
  Radio,
  Search,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import '../styles/myfields.css';

const TABS = ['All Crops', 'Wheat', 'Soybeans', 'Corn', 'Cover Crops'];

const FIELDS = [
  {
    id: 'SEC-01A',
    name: 'North Field Sector A',
    crop: 'Winter Wheat',
    soil: 'Loamy Silt',
    acres: '45.0',
    status: { label: 'Optimal Growth', tone: 'green' },
    moisture: { value: '24%', note: 'In Band', tone: 'ok' },
    temp: { value: '68°F', note: 'Stable' },
    footer: { label: 'Telemetry active', tone: 'ok' },
    group: 'Wheat',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'SEC-04B',
    name: 'East Orchard & Valley',
    crop: 'Honeycrisp Apple',
    soil: 'Clay Loam',
    acres: '28.5',
    status: { label: 'Irrigation Due', tone: 'amber' },
    moisture: { value: '14%', note: 'Low', tone: 'warn' },
    temp: { value: '71°F', note: '+3° Warmer' },
    footer: { label: 'Pump line offline', tone: 'warn' },
    group: 'Cover Crops',
    img: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'SEC-02B',
    name: 'River Ridge Plot B',
    crop: 'Organic Soybeans',
    soil: 'Alluvial Sandy',
    acres: '35.0',
    status: { label: 'Healthy', tone: 'green' },
    moisture: { value: '29%', note: 'Ideal', tone: 'ok' },
    temp: { value: '65°F', note: 'Optimal' },
    footer: { label: 'Telemetry active', tone: 'ok' },
    group: 'Soybeans',
    img: 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'SEC-03C',
    name: 'South Terrace',
    crop: 'Sweetcorn',
    soil: 'Rich Humus',
    acres: '22.0',
    status: { label: 'Tillage Required', tone: 'grey' },
    moisture: { value: '19%', note: 'Monitor', tone: 'ok' },
    temp: { value: '70°F', note: 'Stable' },
    footer: { label: 'Telemetry active', tone: 'ok' },
    group: 'Corn',
    img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'SEC-05A',
    name: 'West Boundary',
    crop: 'Cover Clover',
    soil: 'Sandy Loam',
    acres: '12.0',
    status: { label: 'Fallow Rotation', tone: 'grey' },
    moisture: { value: '31%', note: 'Ideal', tone: 'ok' },
    temp: { value: '66°F', note: 'Optimal' },
    footer: { label: 'Telemetry active', tone: 'ok' },
    group: 'Cover Crops',
    img: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&w=900&q=80',
  },
];

export default function MyFields() {
  const [tab, setTab] = useState('All Crops');
  const [query, setQuery] = useState('');

  const fields = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FIELDS.filter((field) => {
      const matchesTab = tab === 'All Crops' || field.group === tab;
      const matchesQuery =
        !q ||
        [field.name, field.crop, field.soil, field.id]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesTab && matchesQuery;
    });
  }, [tab, query]);

  return (
    <div className="mf">
      {/* -------------------------------- header ------------------------------ */}
      <header className="mf__head">
        <div>
          <p className="mf__eyebrow">
            Geospatial Registry
            <span>•</span>
            <em>5 Active Parcels</em>
          </p>
          <h1 className="ag-page-title mf__title">My Fields</h1>
          <p className="ag-page-sub">
            Manage and monitor all registered parcels across your farm.
          </p>
        </div>

        <div className="mf__headright">
          <span className="mf__acres">
            <Layers size={16} strokeWidth={2} />
            <strong>142.5</strong> Total Acres
          </span>
          <NavLink to="/add-field" className="ag-btn ag-btn--primary mf__add">
            <Plus size={17} strokeWidth={2.4} />
            Add Field
          </NavLink>
        </div>
      </header>

      {/* ------------------------------ filter bar --------------------------- */}
      <section className="mf__bar ag-card">
        <label className="ag-search mf__search">
          <Search size={17} strokeWidth={2} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter parcels by sector name, soil type, crop..."
          />
        </label>

        <div className="mf__tabs">
          {TABS.map((label) => (
            <button
              key={label}
              type="button"
              className="mf__tab"
              aria-pressed={tab === label}
              onClick={() => setTab(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* -------------------------------- grid ------------------------------- */}
      <section className="mf__grid">
        {fields.map((field) => (
          <article key={field.id} className="fcd ag-card">
            <figure className="fcd__figure">
              <img src={field.img} alt={`Aerial view of ${field.name}`} />

              <span className={`fcd__status fcd__status--${field.status.tone}`}>
                <i aria-hidden="true" />
                {field.status.label}
              </span>

              <span className="fcd__id">ID: {field.id}</span>
              <span className="fcd__acres">
                <strong>{field.acres}</strong> Acres
              </span>
            </figure>

            <div className="fcd__body">
              <header className="fcd__head">
                <h2 className="fcd__name">{field.name}</h2>
                <div className="fcd__tools">
                  <button type="button" aria-label={`Edit ${field.name}`}>
                    <Pencil size={15} strokeWidth={1.9} />
                  </button>
                  <button
                    type="button"
                    className="fcd__del"
                    aria-label={`Delete ${field.name}`}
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
                  <p className="fstat__label">Soil Moisture</p>
                  <p
                    className={
                      field.moisture.tone === 'warn'
                        ? 'fstat__value fstat__value--warn'
                        : 'fstat__value'
                    }
                  >
                    {field.moisture.value}
                    <em
                      className={
                        field.moisture.tone === 'warn'
                          ? 'fstat__note fstat__note--warn'
                          : 'fstat__note'
                      }
                    >
                      {field.moisture.tone === 'warn' ? (
                        <TriangleAlert size={11} strokeWidth={2.2} />
                      ) : (
                        <Check size={11} strokeWidth={3} />
                      )}
                      {field.moisture.note}
                    </em>
                  </p>
                </div>

                <span className="fcd__statdiv" aria-hidden="true" />

                <div className="fstat">
                  <p className="fstat__label">Ground Temp</p>
                  <p className="fstat__value">
                    {field.temp.value}
                    <em className="fstat__note fstat__note--plain">
                      {field.temp.note}
                    </em>
                  </p>
                </div>
              </div>

              <footer className="fcd__foot">
                <span
                  className={
                    field.footer.tone === 'warn'
                      ? 'fcd__telemetry fcd__telemetry--warn'
                      : 'fcd__telemetry'
                  }
                >
                  {field.footer.tone === 'warn' ? (
                    <Flame size={14} strokeWidth={2} />
                  ) : (
                    <Radio size={14} strokeWidth={2} />
                  )}
                  {field.footer.label}
                </span>

                <NavLink to="/fields" className="fcd__link">
                  View Details
                  <ArrowRight size={15} strokeWidth={2.2} />
                </NavLink>
              </footer>
            </div>
          </article>
        ))}

        {fields.length === 0 && (
          <p className="mf__empty">No parcels match the current filters.</p>
        )}
      </section>
    </div>
  );
}