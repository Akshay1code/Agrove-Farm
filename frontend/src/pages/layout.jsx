import { NavLink } from 'react-router-dom';
import {
  Bell,
  CalendarCheck,
  CircleUserRound,
  ClipboardPen,
  HelpCircle,
  LayoutGrid,
  MapPinPlus,
  Search,
  SunSnow,
  Tractor,
} from 'lucide-react';
import '../styles/layout.css';

const FARM_OPS = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutGrid },
  { to: '/fields', label: 'My Fields', Icon: Tractor },
  { to: '/activities', label: 'Activities', Icon: CalendarCheck },
  { to: '/advisory', label: 'Advisory', Icon: HelpCircle },
];

const MANAGEMENT = [
  { to: '/add-field', label: 'Add Field', Icon: MapPinPlus },
  { to: '/log-activity', label: 'Log Activity', Icon: ClipboardPen },
  { to: '/profile', label: 'Profile', Icon: CircleUserRound },
];

function NavSection({ title, items }) {
  return (
    <div className="sb__section">
      <p className="sb__label">{title}</p>
      <ul className="sb__list">
        {items.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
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
  return (
    <div className="shell">
      <aside className="sb">
        <div className="sb__brand">
          <span className="sb__brandnote">
            Brand logo. - Primary color: #134e39 - Font: plusJakartaSans
          </span>
          <span className="sb__wordmark">Agrove</span>
        </div>

        <nav className="sb__nav">
          <NavSection title="Farm Operations" items={FARM_OPS} />
          <NavSection title="Management" items={MANAGEMENT} />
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