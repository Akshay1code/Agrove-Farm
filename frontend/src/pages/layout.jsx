import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Bell,
  Leaf,
  CalendarCheck,
  CircleUserRound,
  HelpCircle,
  LayoutGrid,
  Menu,
  Search,
  SunSnow,
  Tractor,
  X,
} from 'lucide-react';
import '../styles/layout.css';

const FARM_OPS = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutGrid },
  { to: '/fields', label: 'My Fields', Icon: Tractor },
  { to: '/activities', label: 'Activities', Icon: CalendarCheck },
  { to: '/advisory', label: 'Advisory', Icon: HelpCircle },
  { to: '/profile', label: 'Profile', Icon: CircleUserRound },
];

function NavSection({ title, items, onNav }) {
  return (
    <div className="sb__section">
      <p className="sb__label">{title}</p>
      <ul className="sb__list">
        {items.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={onNav}
              className={({ isActive }) =>
                isActive ? 'sb__link sb__link--active' : 'sb__link'
              }
            >
              <Icon size={18} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="shell">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sb__overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}
      <aside className={`sb${sidebarOpen ? ' sb--open' : ''}`}>
        <div className="sb__brand">
          <span className="sb__brandmark" aria-hidden="true">
            <Leaf size={18} strokeWidth={2.2} />
          </span>
          <span className="sb__wordmark">Agrove</span>
          <button
            className="sb__close"
            type="button"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sb__nav">
          <NavSection title="Farm Operations" items={FARM_OPS} onNav={closeSidebar} />
        </nav>

        <div className="sb__sync">
          <span className="sb__syncleft">
            <i className="sb__pulse" aria-hidden="true" />
            Telemetry Sync
          </span>
          <span className="sb__synclive">Live</span>
        </div>
      </aside>

      <div className="main">
        <header className="tb">
          {/* Hamburger — visible only on mobile */}
          <button
            className="tb__hamburger"
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <label className="tb__search ag-search">
            <Search size={17} strokeWidth={2} />
            <input
              type="search"
              placeholder="Search sectors, crop batches, sensor metrics..."
            />
          </label>

          <div className="tb__right">
            <div className="tb__weather">
              <SunSnow size={20} strokeWidth={1.8} className="tb__weathericon" />
              <span className="tb__weathertext">
                <strong>24°C Sunny</strong>
                <small>Sector B • Humidity 62%</small>
              </span>
            </div>

            <button className="tb__bell" type="button" aria-label="Notifications">
              <Bell size={19} strokeWidth={1.9} />
              <i className="tb__badge" aria-hidden="true" />
            </button>

            <div className="tb__user">
              <span className="tb__avatar">Prot</span>
              <span className="tb__usertext">
                <strong>Thomas Vance</strong>
                <small>Head Agronomist</small>
              </span>
            </div>
          </div>
        </header>

        <main className="canvas">{children}</main>
      </div>
    </div>
  );
}