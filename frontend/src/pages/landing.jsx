import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
<<<<<<< HEAD
=======
  Bell,
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
  CirclePlay,
  ClipboardList,
  Droplet,
  Leaf,
<<<<<<< HEAD
  LogIn,
  MapPin,
  Satellite,
  ShieldCheck,
=======
  MapPin,
  Satellite,
  Search,
  ShieldCheck,
  Sun,
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
  HelpCircle,
  Zap,
} from 'lucide-react';
import '../styles/landing.css';

<<<<<<< HEAD
=======
const NAV = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/fields', label: 'My Fields' },
  { to: '/activities', label: 'Activities' },
  { to: '/advisory', label: 'Advisory' },
];

>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
const HERO_STATS = [
  { value: '2.4M+', label: 'Monitored Hectares' },
  { value: '31%', label: 'Avg. Irrigation Savings' },
  { value: '99.9%', label: 'Offline Sync Uptime' },
];

const FEATURES = [
  {
    Icon: MapPin,
    title: 'Precision Field Tracking',
    body: 'Geofenced sub-plots layered with high-cadence Sentinel and Planet imagery. Track canopy density variations down to 3×3 meter parcels.',
  },
  {
    Icon: ClipboardList,
    title: 'Streamlined Activity Logs',
    body: 'Zero-friction logging for spray regimes, fertigation passes, and tractor operational cycles. Auto-calculates chemical withhold periods.',
  },
  {
    Icon: HelpCircle,
    title: 'Actionable Agronomic Guidance',
    body: 'Contextual algorithmic models evaluating microclimate forecasts, evapotranspiration curves and historical yield ceilings per sector.',
  },
  {
    Icon: Zap,
    title: 'Engineered for Fieldwork',
    body: 'Full peer-to-peer mesh synchronization. Operates seamlessly in deep tractor cabs, remote valleys, and zero-cellular dead zones.',
  },
];

const HERO_IMG =
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80';

export default function Landing() {
  return (
    <div className="lp">
<<<<<<< HEAD
      <header className="lp__nav">
        <NavLink to="/" className="lp__brand" aria-label="Agrove home">
          <span className="lp__brandmark">
            <Leaf size={17} strokeWidth={2.25} />
          </span>
          <span className="lp__wordmark">Agrove</span>
        </NavLink>

        <nav className="lp__minimal-nav" aria-label="Main navigation">
          <NavLink to="/" end className="lp__home-link">
            Home
          </NavLink>
          <NavLink to="/auth" className="lp__signin">
            <LogIn size={15} strokeWidth={2.2} />
            Sign in
          </NavLink>
        </nav>
      </header>

      <section className="hero">
        <div className="hero__orb hero__orb--one" aria-hidden="true" />
        <div className="hero__orb hero__orb--two" aria-hidden="true" />

=======
      {/* ------------------------------ top nav ------------------------------ */}
      <header className="lp__nav">
        <span className="lp__spec">
          Brand logo. - Primary color: #134e39 - Font: plusJakartaSans - Mode:
          light - Roundness: soft
        </span>

        <div className="lp__navcenter">
          <span className="lp__wordmark">Agrove</span>
          <nav className="lp__links">
            {NAV.map(({ to, label }) => (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  isActive ? 'lp__link lp__link--active' : 'lp__link'
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="lp__navright">
          <label className="lp__search ag-search">
            <Search size={16} strokeWidth={2} />
            <input type="search" placeholder="Search farm system..." />
          </label>

          <div className="lp__weather">
            <Sun size={17} strokeWidth={1.9} />
            <span>
              <strong>24°C</strong>
              <small>Clear</small>
            </span>
          </div>

          <button className="lp__bell" type="button" aria-label="Notifications">
            <Bell size={18} strokeWidth={1.9} />
          </button>

          <div className="lp__user">
            <span className="lp__avatar">Prot</span>
            <span className="lp__username">Thomas</span>
          </div>
        </div>
      </header>

      {/* -------------------------------- hero ------------------------------- */}
      <section className="hero">
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
        <div className="hero__inner">
          <div className="hero__copy">
            <span className="hero__badge">
              <i className="ag-dot" aria-hidden="true" />
              NEXT-GEN AGRONOMIC OS
              <em>•</em>
              <span className="hero__badgever">v3.4 Production Ready</span>
            </span>

            <h1 className="hero__title">
              Smarter Farming,
              <br />
              <span>Higher Yields.</span>
            </h1>

            <p className="hero__lede">
              Agrove bridges multi-spectral satellite telemetry, IoT ground
              monitors, and automated field queues into an executive agronomy
              console. Built for resilient, data-first agriculture under harsh
              field conditions.
            </p>

            <div className="hero__cta">
<<<<<<< HEAD
              <NavLink to="/auth" className="ag-btn ag-btn--primary hero__btn">
=======
              <NavLink to="/dashboard" className="ag-btn ag-btn--primary hero__btn">
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
                Get Started Free
                <ArrowRight size={17} strokeWidth={2.2} />
              </NavLink>
              <NavLink to="/fields" className="ag-btn ag-btn--ghost hero__btn">
                <CirclePlayIcon />
                Explore Platform
              </NavLink>
            </div>

            <dl className="hero__stats">
              {HERO_STATS.map(({ value, label }) => (
                <div key={label} className="hero__stat">
                  <dt>{value}</dt>
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          </div>

<<<<<<< HEAD
          <div className="hero__visual">
            <div className="mock">
              <div className="mock__shine" aria-hidden="true" />
=======
          {/* floating console mock */}
          <div className="hero__visual">
            <div className="mock">
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
              <div className="mock__chrome">
                <span className="mock__brand">
                  <Leaf size={11} strokeWidth={2.2} />
                  Agrove
                </span>
                <span className="mock__tabs">
                  <i>Dashboard</i>
                  <i>Fields</i>
                  <i>Reports</i>
                  <i>Analytics</i>
                  <i>Settings</i>
                  <u />
                </span>
              </div>

              <figure className="mock__map">
                <img src={HERO_IMG} alt="Aerial view of monitored crop parcels" />
<<<<<<< HEAD
                <div className="mock__scanline" aria-hidden="true" />
=======
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
                <span className="mock__chip mock__chip--tl">
                  <Satellite size={12} strokeWidth={2} />
                  Sentinel-2 Live Pass
                </span>
                <span className="mock__chip mock__chip--tr">NDVI: 0.82 Optimal</span>
                <figcaption className="mock__caption">
                  <span>Sector 04B • Organic Soybeans</span>
                  <span>Last refreshed 8m ago</span>
                </figcaption>
              </figure>

              <div className="mock__metrics">
                <div className="mock__metric">
                  <span className="mock__metrichead">
                    Soil Moisture (20cm)
                    <Droplet size={13} strokeWidth={2} />
                  </span>
                  <p className="mock__metricval">
                    34.8% <em>+1.2%</em>
                  </p>
                  <svg
                    className="mock__spark"
                    viewBox="0 0 160 34"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 26 C 26 26, 34 8, 58 10 S 96 30, 122 20 S 148 6, 158 8"
                      fill="none"
                      stroke="var(--green-600)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="mock__metric">
                  <span className="mock__metrichead">
                    Nitrogen Index
                    <Leaf size={13} strokeWidth={2} />
                  </span>
                  <p className="mock__metricval">
                    142 <em className="mock__unit">kg/ha</em>
                  </p>
                  <span className="mock__bar" role="presentation">
                    <i style={{ width: '68%' }} />
                  </span>
                </div>
              </div>

              <div className="mock__ai">
                <span className="mock__aiicon">
                  <Zap size={13} strokeWidth={2.2} />
                </span>
                <p>
                  AI Directive: Soil moisture nearing capacity; postpone Pivot 3
                  cycle.
                </p>
                <span className="mock__aitag">Applied</span>
              </div>
            </div>

            <div className="iso">
              <span className="iso__icon">
                <ShieldCheck size={17} strokeWidth={2} />
              </span>
              <span className="iso__text">
                <strong>ISO 14064</strong>
                <small>Audited Carbon Soil Sequestration</small>
              </span>
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
=======
      {/* ------------------------------ features ----------------------------- */}
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
      <section className="fs">
        <div className="fs__head">
          <div>
            <p className="ag-eyebrow fs__eyebrow">Agrove Foundation</p>
            <h2 className="fs__title">Engineered for Sovereign Farm Command</h2>
          </div>
          <p className="fs__note">
            Every module is calibrated to eliminate guesswork, synchronizing
            biological observations with enterprise logistical workflows.
          </p>
        </div>

        <div className="fs__grid">
<<<<<<< HEAD
          {FEATURES.map(({ Icon, title, body }, index) => (
            <article key={title} className="fcard" style={{ '--card-delay': `${index * 90}ms` }}>
=======
          {FEATURES.map(({ Icon, title, body }) => (
            <article key={title} className="fcard">
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
              <span className="fcard__icon">
                <Icon size={19} strokeWidth={1.9} />
              </span>
              <h3 className="fcard__title">{title}</h3>
              <p className="fcard__body">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

<<<<<<< HEAD
=======
/** small wrapper so the play glyph keeps its own stroke weight */
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea
function CirclePlayIcon() {
  return <CirclePlay size={17} strokeWidth={1.9} />;
}
