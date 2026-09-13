import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  ClipboardPen,
  Droplet,
  Grid3x3,
  Leaf,
  Map,
  MapPin,
  MapPinPlus,
  Mountain,
  Power,
  Radio,
  Satellite,
  Sprout,
  Sun,
  Waves,
  Wheat,
} from 'lucide-react';
import '../styles/dashboard.css';

const KPIS = [
  {
    label: 'Active Land',
    value: '142.5',
    unit: 'Acres',
    Icon: Mountain,
    foot: { text: '100% in rotational cycle', tone: 'check' },
  },
  {
    label: 'Managed Fields',
    value: '6',
    unit: 'Parcels',
    Icon: Grid3x3,
    foot: { text: 'All sectors active & mapped', tone: 'dot' },
  },
  {
    label: 'Active Crops',
    value: '4',
    unit: 'Varieties',
    Icon: Sprout,
    foot: { text: 'Main crop: Winter Wheat', tone: 'leaf' },
  },
];

const CROPS = [
  { name: 'Wheat', pct: 45, acres: '64.1 Acres', color: 'var(--green-800)' },
  { name: 'Soybeans', pct: 30, acres: '42.8 Acres', color: 'var(--green-600)' },
  { name: 'Sweetcorn', pct: 15, acres: '21.4 Acres', color: '#7c4a12' },
  { name: 'Cover Crop', pct: 10, acres: '14.2 Acres', color: 'var(--green-400)' },
];

const ACTIVITIES = [
  {
    Icon: Waves,
    title: 'Drip Irrigation',
    where: 'North Field • Sector 3',
    note: 'Discharged 18.5k liters via low-pressure automated manifold.',
    time: 'Today, 06:30 AM',
  },
  {
    Icon: Leaf,
    title: 'Organic Compost',
    where: 'East Orchard • Plot 1A',
    note: 'Microbe-dense organic topsoil blend applied at 4 tons/hectare.',
    time: 'Yesterday, 04:15 PM',
  },
  {
    Icon: Wheat,
    title: 'Winter Wheat Sowing',
    where: 'Plot B • 32 Acres',
    note: 'Precision seeder calibrator verified: 450 seeds/m² depth depth 3.5cm.',
    time: 'May 12, 11:20 AM',
  },
];

const FIELD_IMG =
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=80';

export default function Dashboard() {
  return (
    <div className="db">
      {/* ------------------------------- greeting ----------------------------- */}
      <section className="db__hero ag-card">
        <div className="db__herocopy">
          <div className="db__meta">
            <span className="db__metachip">
              <MapPin size={13} strokeWidth={2.1} />
              Meadow Creek Valley
            </span>
            <span className="db__metasep">•</span>
            <span className="db__metachip db__metachip--plain">
              <Sun size={13} strokeWidth={2.1} />
              Sunny 24°C
            </span>
            <span className="db__metasep">•</span>
            <span className="db__metachip db__metachip--plain">45% Humidity</span>
          </div>

          <h1 className="db__title">Good morning, Farmer Thomas</h1>
          <p className="db__sub">
            Telemetry feeds are fully synced across all 6 production parcels.
            Conditions remain primed for late-spring field management.
          </p>
        </div>

        <div className="db__actions">
          <NavLink to="/log-activity" className="ag-btn ag-btn--primary">
            <ClipboardPen size={17} strokeWidth={2} />
            + Log Activity
          </NavLink>
          <NavLink to="/add-field" className="ag-btn ag-btn--ghost">
            <MapPinPlus size={17} strokeWidth={2} />
            + Add Field
          </NavLink>
          <NavLink to="/fields" className="ag-btn ag-btn--white">
            <Map size={17} strokeWidth={2} />
            Field Map
          </NavLink>
        </div>
      </section>

      {/* --------------------------------- KPIs ------------------------------- */}
      <section className="db__kpis">
        {KPIS.map(({ label, value, unit, Icon, foot }) => (
          <article key={label} className="kpi ag-card">
            <header className="kpi__head">
              <p className="kpi__label">{label}</p>
              <span className="ag-icon-tile kpi__icon">
                <Icon size={18} strokeWidth={1.9} />
              </span>
            </header>

            <p className="kpi__value">
              {value} <em>{unit}</em>
            </p>

            <p className={`kpi__foot kpi__foot--${foot.tone}`}>
              {foot.tone === 'check' && <CheckGlyph />}
              {foot.tone === 'dot' && <i className="ag-dot" aria-hidden="true" />}
              {foot.tone === 'leaf' && <Leaf size={13} strokeWidth={2} />}
              {foot.text}
            </p>
          </article>
        ))}

        {/* moisture card carries its own badge + delta row */}
        <article className="kpi ag-card">
          <header className="kpi__head">
            <p className="kpi__label">Soil Moisture Index</p>
            <span className="ag-icon-tile kpi__icon kpi__icon--green">
              <Droplet size={18} strokeWidth={1.9} />
            </span>
          </header>

          <p className="kpi__value">
            68% <span className="ag-badge ag-badge--green kpi__badge">Optimal</span>
          </p>

          <p className="kpi__foot kpi__foot--split">
            <span>Target: 60-75%</span>
            <strong>+2.1% (24h)</strong>
          </p>
        </article>
      </section>

      {/* ---------------------------- middle two-up --------------------------- */}
      <section className="db__grid">
        {/* crop area distribution */}
        <article className="dist ag-card">
          <header className="panel__head">
            <div>
              <h2 className="panel__title">Crop Area Distribution</h2>
              <p className="panel__sub">Allocation across 142.5 cultivated acres</p>
            </div>
            <NavLink to="/fields" className="panel__link">
              View All Fields
              <ArrowRight size={15} strokeWidth={2.2} />
            </NavLink>
          </header>

          <div className="dist__bar" role="img" aria-label="Crop allocation by share">
            {CROPS.map(({ name, pct, color }) => (
              <i
                key={name}
                style={{ width: `${pct}%`, background: color }}
                title={`${name} ${pct}%`}
              />
            ))}
          </div>

          <div className="dist__legend">
            {CROPS.map(({ name, pct, acres, color }) => (
              <div key={name} className="legend">
                <p className="legend__name">
                  <i style={{ background: color }} aria-hidden="true" />
                  {name}
                </p>
                <p className="legend__pct">{pct}%</p>
                <p className="legend__acres">{acres}</p>
              </div>
            ))}
          </div>

          <figure className="dist__figure">
            <img src={FIELD_IMG} alt="Satellite composite of cultivated parcels" />
            <figcaption>
              <span className="dist__sat">
                <Satellite size={13} strokeWidth={2} />
                Sector Sentinel Orbit Sync: 42 mins ago
              </span>
              <span className="dist__ndvi">NDVI 0.78</span>
            </figcaption>
          </figure>
        </article>

        {/* recent activities */}
        <article className="recent ag-card">
          <header className="panel__head">
            <div>
              <h2 className="panel__title">Recent Activities</h2>
              <p className="panel__sub">Executive operational log</p>
            </div>
            <NavLink to="/activities" className="panel__link">
              View All Activities
              <ArrowRight size={15} strokeWidth={2.2} />
            </NavLink>
          </header>

          <ul className="recent__list">
            {ACTIVITIES.map(({ Icon, title, where, note, time }) => (
              <li key={title} className="rrow">
                <span className="ag-icon-tile rrow__icon">
                  <Icon size={18} strokeWidth={1.9} />
                </span>

                <div className="rrow__body">
                  <div className="rrow__top">
                    <h3 className="rrow__title">{title}</h3>
                    <span className="rrow__time">{time}</span>
                  </div>
                  <p className="rrow__where">{where}</p>
                  <p className="rrow__note">{note}</p>
                </div>
              </li>
            ))}

            <li className="rrow rrow--node">
              <span className="ag-icon-tile rrow__icon">
                <Radio size={18} strokeWidth={1.9} />
              </span>
              <div className="rrow__body">
                <h3 className="rrow__title">Telemetry Station Node #4</h3>
                <p className="rrow__where">Battery 94% • LoRa Mesh Active</p>
              </div>
              <i className="rrow__live" aria-hidden="true" />
            </li>
          </ul>
        </article>
      </section>

      {/* ------------------------------- advisory ----------------------------- */}
      <section className="adv ag-card">
        <span className="adv__icon">
          <Power size={20} strokeWidth={2} />
        </span>

        <div className="adv__body">
          <p className="adv__tags">
            <span className="ag-badge ag-badge--amber">Urgent Advisory</span>
            <span className="adv__engine">Agronomy Engine</span>
          </p>
          <h2 className="adv__title">
            Optimal planting conditions window across next 48h before rainfall
          </h2>
          <p className="adv__note">
            Low wind speeds (4-6 km/h) and consistent topsoil temperature (16°C)
            make the next 48 hours ideal for legume seeding before Thursday
            evening
          </p>
        </div>

        <NavLink to="/advisory" className="ag-btn ag-btn--primary adv__btn">
          View Advisory
          <ArrowRight size={17} strokeWidth={2.2} />
        </NavLink>
      </section>
    </div>
  );
}

function CheckGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="m8.2 12.4 2.5 2.5 5-5.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}