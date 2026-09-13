import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Droplet,
  GitBranch,
  Layers,
  Radio,
  Snowflake,
  SlidersHorizontal,
  Sprout,
  Thermometer,
  Tractor,
  TriangleAlert,
} from 'lucide-react';
import '../styles/advisory.css';

const CROPS = ['Wheat (Selected)', 'Soybeans', 'Corn', 'Apples'];
const SOILS = ['Loamy Silt (Selected)', 'Clay Loam', 'Sandy Soil'];

const STAGE_METRICS = [
  {
    Icon: Droplet,
    label: 'Watering Rhythm',
    value: '18–22',
    unit: 'mm/wk',
    note: 'Low-pressure center pivot irrigation in morning slots to suppress nocturnal damping-off.',
  },
  {
    Icon: GitBranch,
    label: 'Root Anchorage',
    value: '14.6',
    unit: 'cm avg',
    note: 'Deep lateral root propagation favored by moderate loamy silt aeration.',
  },
  {
    Icon: Thermometer,
    label: 'Thermal Floor',
    value: '> 3.5',
    unit: '°C',
    note: 'Crown tissue remains stable; halt nitrogen when sub-zero frost spans >6h.',
  },
];

const ALERT_ACTIONS = [
  {
    Icon: Tractor,
    title: 'Pre-Freeze Soil Consolidation (Rolling)',
    tag: 'Urgent',
    body: 'Pack loose loamy silt topsoil using cambridge rollers. Compacted moist soil transfers daytime solar heat to canopy 1.8x faster than fluffed ground.',
  },
  {
    Icon: Layers,
    title: 'Potassium Foliar Buffer Application',
    tag: 'Prior to 16:00',
    body: 'Dispense monopotassium phosphate (MKP) at 2.5 kg/ha. Enhances plant cell osmotic pressure and depresses internal freezing thresholds.',
  },
  {
    Icon: Radio,
    title: 'Sensor Calibration & Thermocouple Checks',
    tag: 'Continuous',
    body: 'Verify battery telemetry on frost node beacons deployed across northern field boundary drainage lines.',
  },
];

const CROP_IMG =
  'https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=1200&q=80';

export default function Advisory() {
  const [crop, setCrop] = useState(CROPS[0]);
  const [soil, setSoil] = useState(SOILS[0]);

  return (
    <div className="adv2">
      {/* -------------------------- back link + engine ------------------------ */}
      <div className="adv2__topline">
        <NavLink to="/dashboard" className="adv2__back">
          <ArrowLeft size={18} strokeWidth={2.2} />
          Back to Dashboard
        </NavLink>

        <span className="adv2__engine">
          <i className="ag-dot" aria-hidden="true" />
          Live Agronomy Engine • Active Model v4.2
        </span>
      </div>

      {/* -------------------------------- header ----------------------------- */}
      <header className="adv2__head">
        <div>
          <p className="adv2__eyebrow">Prescriptive Field Intelligence</p>
          <h1 className="ag-page-title">Crop &amp; Soil Advisory</h1>
          <p className="ag-page-sub">
            Agronomic recommendations tailored to your local seasonal conditions
          </p>
        </div>

        <div className="pheno ag-card">
          <span className="pheno__icon">
            <CalendarDays size={19} strokeWidth={1.9} />
          </span>
          <span className="pheno__text">
            <small>Phenological Window</small>
            <strong>Late Autumn • Week 46</strong>
          </span>
        </div>
      </header>

      {/* -------------------------------- filters ---------------------------- */}
      <section className="filters ag-card">
        <div className="filters__group">
          <p className="filters__label">
            <Sprout size={14} strokeWidth={2} />
            Target Crop
          </p>
          <div className="ag-pills">
            {CROPS.map((label) => (
              <button
                key={label}
                type="button"
                className="ag-pill"
                aria-pressed={crop === label}
                onClick={() => setCrop(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <span className="filters__divider" aria-hidden="true" />

        <div className="filters__group">
          <p className="filters__label">
            <TriangleAlert size={14} strokeWidth={2} />
            Soil Profile
          </p>
          <div className="ag-pills">
            {SOILS.map((label) => (
              <button
                key={label}
                type="button"
                className="ag-pill"
                aria-pressed={soil === label}
                onClick={() => setSoil(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <span className="filters__active">
          <SlidersHorizontal size={15} strokeWidth={2} />
          Active Filters: <strong>Wheat • Loamy Silt</strong>
        </span>
      </section>

      {/* ------------------------------- two-up ------------------------------ */}
      <section className="adv2__grid">
        {/* --------------------------- crop care ---------------------------- */}
        <div className="col">
          <header className="col__head">
            <span className="col__icon col__icon--green">
              <Sprout size={18} strokeWidth={2} />
            </span>
            <div className="col__titles">
              <p className="col__eyebrow">Stage Guideline</p>
              <h2 className="col__title">Crop Care (Phase 3)</h2>
            </div>
            <span className="ag-badge ag-badge--green">Optimal Cadence</span>
          </header>

          <article className="stage ag-card">
            <div className="stage__tags">
              <span className="ag-badge ag-badge--green">
                Phase 3: Active Growth
              </span>
              <span className="stage__code">• Phenology code BBCH 21-29</span>
            </div>

            <h3 className="stage__title">Winter Wheat Tillering Stage Maintenance</h3>
            <p className="stage__body">
              Crown root networks are solidifying across upper 15cm strata.
              Synchronize water allocation with overnight temperature projections
              to avoid root chill and stem weakness.
            </p>

            <figure className="stage__figure">
              <img src={CROP_IMG} alt="Young winter wheat tillering in silt loam" />
              <figcaption>
                <span className="stage__figleft">
                  <i className="stage__figdot" aria-hidden="true" />
                  Sector 4-B Silt Loam Horizon
                </span>
                <span>Depth: 12-18cm</span>
              </figcaption>
            </figure>

            <div className="stage__metrics">
              {STAGE_METRICS.map(({ Icon, label, value, unit, note }) => (
                <div key={label} className="smet">
                  <p className="smet__label">
                    <Icon size={13} strokeWidth={2} />
                    {label}
                  </p>
                  <p className="smet__value">
                    {value} <em>{unit}</em>
                  </p>
                  <p className="smet__note">{note}</p>
                </div>
              ))}
            </div>

            <footer className="stage__foot">
              <p className="stage__review">
                <CheckGlyph />
                Next review cycle: <strong>In 4 Days (Nov 21)</strong>
              </p>
              <button type="button" className="ag-btn ag-btn--primary stage__btn">
                Log Phenology Check
                <ArrowRight size={16} strokeWidth={2.2} />
              </button>
            </footer>
          </article>
        </div>

        {/* ------------------------ microclimate alerts --------------------- */}
        <div className="col">
          <header className="col__head">
            <span className="col__icon col__icon--amber">
              <Snowflake size={18} strokeWidth={2} />
            </span>
            <div className="col__titles">
              <p className="col__eyebrow col__eyebrow--amber">Atmospheric Risk</p>
              <h2 className="col__title">Microclimate Alerts</h2>
            </div>
            <span className="ag-badge ag-badge--amber">High Watch</span>
          </header>

          <article className="alerts ag-card">
            <div className="alerts__top">
              <div className="alerts__intro">
                <p className="alerts__tags">
                  <span className="ag-badge ag-badge--amber">Freeze Advisory</span>
                  <span className="alerts__eta">Expected in: 36h</span>
                </p>
                <h3 className="alerts__title">Frost Protection Preparation</h3>
                <p className="alerts__body">
                  Radiational cooling forecast projects overnight ground
                  temperatures plunging to -2.8°C across low-lying silt
                  depressions.
                </p>
              </div>

              <div className="temp">
                <Snowflake size={19} strokeWidth={2} />
                <p className="temp__value">-2.8°</p>
                <p className="temp__label">
                  Min
                  <br />
                  Expected
                </p>
              </div>
            </div>

            <ul className="alerts__list">
              {ALERT_ACTIONS.map(({ Icon, title, tag, body }) => (
                <li key={title} className="arow">
                  <span className="arow__icon">
                    <Icon size={16} strokeWidth={1.9} />
                  </span>
                  <div className="arow__body">
                    <div className="arow__top">
                      <h4 className="arow__title">{title}</h4>
                      <span className="arow__tag">{tag}</span>
                    </div>
                    <p className="arow__note">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="alerts__foot">
              <button type="button" className="ag-btn ag-btn--white alerts__btn">
                Configure Automated Sprinkler Trigger
              </button>
            </footer>
          </article>
        </div>
      </section>
    </div>
  );
}

function CheckGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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