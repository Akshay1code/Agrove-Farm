import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  CirclePlay,
  ClipboardList,
  Droplet,
  Leaf,
  LogIn,
  MapPin,
  Menu,
  Satellite,
  Search,
  ShieldCheck,
  Sun,
  X,
  Zap,
} from 'lucide-react';

import '../styles/landing.css';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/fields', label: 'My Fields' },
  { to: '/activities', label: 'Activities' },
  { to: '/advisory', label: 'Advisory' },
];

const HERO_STATS = [
  { value: '2.4M+', label: 'Monitored Hectares' },
  { value: '31%', label: 'Avg. Irrigation Savings' },
  { value: '99.9%', label: 'Offline Sync Uptime' },
];

const FEATURES = [
  {
    Icon: MapPin,
    title: 'Precision Field Tracking',
    body: 'Track your fields, crops and farm activities from one organized workspace.',
  },
  {
    Icon: ClipboardList,
    title: 'Streamlined Activity Logs',
    body: 'Record sowing, irrigation, fertilizer, pesticide and harvest activities with ease.',
  },
  {
    Icon: Leaf,
    title: 'Actionable Farm Advisory',
    body: 'Get practical crop and soil guidance based on the information stored in your farm.',
  },
  {
    Icon: Zap,
    title: 'Built for Real Farm Work',
    body: 'A simple responsive experience designed to keep important farm information accessible.',
  },
];

const HERO_IMG =
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80';

export default function Landing() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="lp">
      {/* Navigation */}
      <header className="lp__nav">
        <NavLink to="/" className="lp__brand" aria-label="Agrove home">
          <span className="lp__brandmark">
            <Leaf size={17} strokeWidth={2.25} />
          </span>
          <span className="lp__wordmark">Agrove</span>
        </NavLink>

        <nav className="lp__links" aria-label="Main navigation">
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

        <div className="lp__navright">
          <label className="lp__search ag-search">
            <Search size={16} strokeWidth={2} />
            <input type="search" placeholder="Search..." />
          </label>

          <div className="lp__weather">
            <Sun size={17} strokeWidth={1.9} />
            <span>
              <strong>24°C</strong>
              <small>Clear</small>
            </span>
          </div>

          <button
            className="lp__bell"
            type="button"
            aria-label="Notifications"
          >
            <Bell size={18} strokeWidth={1.9} />
          </button>

          <NavLink to="/auth" className="lp__signin">
            <LogIn size={15} strokeWidth={2.2} />
            Sign in
          </NavLink>

          <button
            className="lp__toggle"
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {mobileNavOpen && (
        <div className="lp__mobiledrawer" aria-label="Mobile navigation">
          <nav className="lp__mobilelinks">
            {NAV.map(({ to, label }) => (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  isActive ? 'lp__mobilelink lp__mobilelink--active' : 'lp__mobilelink'
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="lp__mobilerow">
            <label className="lp__search lp__mobilesearch ag-search">
              <Search size={16} strokeWidth={2} />
              <input type="search" placeholder="Search..." />
            </label>
            <div className="lp__weather lp__mobileweather">
              <Sun size={17} strokeWidth={1.9} />
              <span>
                <strong>24°C</strong>
                <small>Clear</small>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="hero">
        <div className="hero__orb hero__orb--one" aria-hidden="true" />
        <div className="hero__orb hero__orb--two" aria-hidden="true" />

        <div className="hero__inner">
          <div className="hero__copy">
            <span className="hero__badge">
              <i className="ag-dot" aria-hidden="true" />
              SMART FARM MANAGEMENT
              <em>•</em>
              <span className="hero__badgever">Built for Modern Farmers</span>
            </span>

            <h1 className="hero__title">
              Smarter Farming,
              <br />
              <span>Higher Yields.</span>
            </h1>

            <p className="hero__lede">
              Agrove brings your fields, crops, activities and farm advisory
              together in one simple digital workspace. Make better decisions
              with organized farm data and practical insights.
            </p>

            <div className="hero__cta">
              <NavLink
                to="/auth"
                className="ag-btn ag-btn--primary hero__btn"
              >
                Get Started Free
                <ArrowRight size={17} strokeWidth={2.2} />
              </NavLink>

              <NavLink
                to="/fields"
                className="ag-btn ag-btn--ghost hero__btn"
              >
                <CirclePlay size={17} strokeWidth={1.9} />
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

          {/* Dashboard Preview */}
          <div className="hero__visual">
            <div className="mock">
              <div className="mock__shine" aria-hidden="true" />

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
                <img
                  src={HERO_IMG}
                  alt="Aerial view of monitored crop parcels"
                />

                <div className="mock__scanline" aria-hidden="true" />

                <span className="mock__chip mock__chip--tl">
                  <Satellite size={12} strokeWidth={2} />
                  Field Monitoring
                </span>

                <span className="mock__chip mock__chip--tr">
                  Crop Health: Optimal
                </span>

                <figcaption className="mock__caption">
                  <span>Sector 04B • Organic Soybeans</span>
                  <span>Updated 8m ago</span>
                </figcaption>
              </figure>

              <div className="mock__metrics">
                <div className="mock__metric">
                  <span className="mock__metrichead">
                    Soil Moisture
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
                  AI Insight: Soil moisture is healthy. Continue monitoring
                  irrigation levels.
                </p>

                <span className="mock__aitag">Active</span>
              </div>
            </div>

            <div className="iso">
              <span className="iso__icon">
                <ShieldCheck size={17} strokeWidth={2} />
              </span>

              <span className="iso__text">
                <strong>AGROVE PLATFORM</strong>
                <small>Organized. Connected. Data-driven.</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="fs">
        <div className="fs__head">
          <div>
            <p className="ag-eyebrow fs__eyebrow">Agrove Foundation</p>
            <h2 className="fs__title">
              Everything your farm needs in one place
            </h2>
          </div>

          <p className="fs__note">
            Keep your fields, activities and advisory information organized so
            you can spend less time managing data and more time managing your
            farm.
          </p>
        </div>

        <div className="fs__grid">
          {FEATURES.map(({ Icon, title, body }, index) => (
            <article
              key={title}
              className="fcard"
              style={{ '--card-delay': `${index * 90}ms` }}
            >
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