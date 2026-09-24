import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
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
  Sprout,
  Sun,
  Waves,
  Wheat,
} from 'lucide-react';
import '../styles/dashboard.css';
import { authService } from '../services/authService';
import { farmService } from '../services/farmService';
import { analyticsService } from '../services/analyticsService';
import { taskService } from '../services/taskService';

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

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [activities, setActivities] = useState([]);
  const [hoveredCrop, setHoveredCrop] = useState(null);

  useEffect(() => {
    authService.profile().then(setProfile).catch(() => {});
    taskService.getTasks().then((data) => setActivities(data.result || [])).catch(() => setActivities([]));
    farmService.getFarm({ suppressGlobalError: true })
      .then((data) => data.result?.farm_id && analyticsService.cropByArea(data.result.farm_id))
      .then((data) => data?.payload && setAnalytics(data.payload))
      .catch(() => {});
  }, []);

  const displayName = profile?.name || profile?.nickname || profile?.username || 'Farmer';
  const cropByArea = analytics?.cropByArea || [];
  const chartColors = ['#0f5a43', '#258d68', '#8a5318', '#42d780', '#6b8e23'];

  return (
    <div className="db">
      {/* ------------------------------- greeting ----------------------------- */}
      <section className="db__hero ag-card">
        <div className="db__herocopy">
          <div className="db__meta">
            <span className="db__metachip">
              <MapPin size={13} strokeWidth={2.1} />
              {profile?.location || 'Your farm'}
            </span>
            <span className="db__metasep">•</span>
            <span className="db__metachip db__metachip--plain">
              <Sun size={13} strokeWidth={2.1} />
              Sunny 24°C
            </span>
            <span className="db__metasep">•</span>
            <span className="db__metachip db__metachip--plain">45% Humidity</span>
          </div>

          <h1 className="db__title">Good morning, {displayName}</h1>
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
              <p className="panel__sub">
                Allocation across {analytics?.totalArea ?? 0} cultivated acres
              </p>
            </div>
            <NavLink to="/fields" className="panel__link">
              View All Fields
              <ArrowRight size={15} strokeWidth={2.2} />
            </NavLink>
          </header>

          <div className="dist__donut-wrap" role="img" aria-label="Crop percentage distribution">
            <div className="dist__donut">
              <svg className="dist__donut-svg" viewBox="0 0 100 100" aria-hidden="true">
                <circle className="dist__donut-track" cx="50" cy="50" r="38" />
                {(() => {
                  let offset = 0;
                  return cropByArea.map(({ name, area, percentage }, index) => {
                    const segment = (
                      <circle
                        key={name}
                        className={`dist__donut-segment ${hoveredCrop?.name === name ? 'is-hovered' : ''}`}
                        cx="50"
                        cy="50"
                        r="38"
                        pathLength="100"
                        stroke={chartColors[index % chartColors.length]}
                        strokeDasharray={`${percentage} ${100 - percentage}`}
                        strokeDashoffset={-offset}
                        onMouseEnter={() => setHoveredCrop({ name, area, percentage })}
                        onMouseLeave={() => setHoveredCrop(null)}
                      />
                    );
                    offset += Number(percentage) || 0;
                    return segment;
                  });
                })()}
              </svg>
              <div className="dist__donut-center">
                <span>Cultivated Total</span>
                <strong>{analytics?.totalArea ?? 0}</strong>
                <small>ACRES</small>
              </div>
              {hoveredCrop && (
                <div className="dist__tooltip">
                  <strong>{hoveredCrop.name}</strong>
                  <span>{hoveredCrop.percentage}% of cultivated area</span>
                  <small>{hoveredCrop.area} Acres</small>
                </div>
              )}
            </div>
          </div>

          <div className="dist__legend dist__legend--areas">
            {cropByArea.map(({ name, area }, index) => (
              <div key={name} className="legend legend--area">
                <p className="legend__name">
                  <i style={{ background: chartColors[index % chartColors.length] }} aria-hidden="true" />
                  {name}
                </p>
                <strong className="legend__acres">{area} Acres</strong>
              </div>
            ))}
          </div>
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
            {activities.length ? activities.map(({ title, description, status, createdAt, dueDate }) => (
              <li key={title} className="rrow">
                <span className="ag-icon-tile rrow__icon">
                  <ClipboardPen size={18} strokeWidth={1.9} />
                </span>

                <div className="rrow__body">
                  <div className="rrow__top">
                    <h3 className="rrow__title">{title}</h3>
                    <span className="rrow__time">{new Date(createdAt || dueDate).toLocaleDateString()}</span>
                  </div>
                  <p className="rrow__where">{status || 'Recorded activity'}</p>
                  {description && <p className="rrow__note">{description}</p>}
                </div>
              </li>
            )) : (
              <li className="rrow rrow--empty">
                <div className="rrow__body">
                  <h3 className="rrow__title">No activities recorded</h3>
                  <p className="rrow__where">Your latest farm activities will appear here.</p>
                </div>
              </li>
            )}

            {false && <li className="rrow rrow--node">
              <span className="ag-icon-tile rrow__icon">
                <Radio size={18} strokeWidth={1.9} />
              </span>
              <div className="rrow__body">
                <h3 className="rrow__title">Telemetry Station Node #4</h3>
                <p className="rrow__where">Battery 94% • LoRa Mesh Active</p>
              </div>
              <i className="rrow__live" aria-hidden="true" />
            </li>}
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
