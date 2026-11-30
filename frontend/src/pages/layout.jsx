import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Leaf,
  CalendarCheck,
  CircleUserRound,
  ClipboardPen,
  ChevronDown,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  Settings,
  Moon,
  Sun,
  SunSnow,
  Tractor,
  User,
  X,
} from 'lucide-react';
import '../styles/layout.css';
import { authService } from '../services/authService';
import QuickActions from '../components/dashboard/QuickActions';

const FARM_OPS = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutGrid },
  { to: '/fields', label: 'My Fields', Icon: Tractor },
  { to: '/activities', label: 'Activities', Icon: CalendarCheck },
  { to: '/advisory', label: 'Advisory', Icon: HelpCircle },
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminArea = location.pathname.startsWith('/admin');
  const [profile, setProfile] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => { try { return localStorage.getItem('agrove.theme') === 'dark'; } catch { return false; } });

  useEffect(() => { document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'; try { localStorage.setItem('agrove.theme', darkMode ? 'dark' : 'light'); } catch { /* storage is optional */ } }, [darkMode]);

  useEffect(() => {
    if (import.meta.env.DEV && sessionStorage.getItem('ag_demo_admin') === 'true') {
      setProfile({ name: 'Demo Administrator', email: 'demo_admin', role: 'admin' });
      return undefined;
    }
    authService.profile().then(setProfile).catch(() => navigate('/auth'));
  }, [navigate]);

  const displayName = profile?.name || profile?.nickname || profile?.username || 'Agrove user';

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeSidebar = () => setSidebarOpen(false);

  const handleProfileClick = () => {
    setMenuOpen(false);
    navigate('/profile');
  };

  const handleSettingsClick = () => {
    setMenuOpen(false);
    setSettingsOpen(true);
  };

  const handleSignOut = async () => {
    setMenuOpen(false);
    try {
      await authService.logout();
    } finally {
      navigate('/auth', { replace: true });
    }
  };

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
          {isAdminArea ? (
            <NavSection
              title="Administration"
              items={[{ to: '/admin/advisory', label: 'Advisory Content', Icon: Settings }, { to: '/admin/audit-logs', label: 'Audit Logs', Icon: ClipboardPen }]}
              onNav={closeSidebar}
            />
          ) : (
            <>
              <NavSection title="Farm Operations" items={FARM_OPS} onNav={closeSidebar} />
              {profile?.role === 'admin' && <NavSection title="Administration" items={[{ to: '/admin/advisory', label: 'Advisory Content', Icon: Settings }]} onNav={closeSidebar} />}
            </>
          )}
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
              <SunSnow
                size={20}
                strokeWidth={1.8}
                className="tb__weathericon"
              />
              <span className="tb__weathertext">
                <strong>24°C Sunny</strong>
                <small>Sector B • Humidity 62%</small>
              </span>
            </div>

            {/* User Profile Trigger & Dropdown */}
            <div className="tb__user-wrapper" ref={userMenuRef}>
              <button
                type="button"
                className={`tb__user tb__user-btn ${menuOpen ? 'tb__user--open' : ''
                  }`}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="true"
                aria-label="User profile account menu"
                id="user-account-button"
              >
                <span className="tb__avatar">
                  {profile?.profileImageUrl ? <img src={profile.profileImageUrl} alt="Profile" /> : <CircleUserRound size={22} strokeWidth={1.8} />}
                </span>

                <span className="tb__usertext">
                  <strong>{displayName}</strong>
                  <small>Farm operator</small>
                </span>

                <ChevronDown
                  size={14}
                  strokeWidth={2.2}
                  className={`tb__user-chevron ${menuOpen ? 'tb__user-chevron--open' : ''
                    }`}
                />
              </button>

              {menuOpen && (
                <div
                  className="tb__dropdown"
                  role="menu"
                  aria-labelledby="user-account-button"
                >
                  <div className="tb__dropdown-header">
                    <strong className="tb__dropdown-name">
                      {displayName}
                    </strong>
                    <span className="tb__dropdown-email">
                      {profile?.email || 'Profile email unavailable'}
                    </span>
                  </div>

                  <div className="tb__dropdown-divider" role="separator" />

                  <div className="tb__dropdown-list">
                    <button
                      type="button"
                      className="tb__dropdown-item"
                      role="menuitem"
                      onClick={handleProfileClick}
                    >
                      <User size={15} strokeWidth={2} />
                      <span>Profile</span>
                    </button>

                    <button
                      type="button"
                      className="tb__dropdown-item"
                      role="menuitem"
                      onClick={handleSettingsClick}
                    >
                      <Settings size={15} strokeWidth={2} />
                      <span>Account Settings</span>
                    </button>
                  </div>

                  <div className="tb__dropdown-divider" role="separator" />

                  <button
                    type="button"
                    className="tb__dropdown-item tb__dropdown-item--danger"
                    role="menuitem"
                    onClick={handleSignOut}
                  >
                    <LogOut size={15} strokeWidth={2} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

      <main className="canvas">{children}</main>
      {location.pathname !== '/profile' && <QuickActions />}
      {settingsOpen && <div className="settings-modal-backdrop" role="presentation" onClick={() => setSettingsOpen(false)}><section className="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" onClick={(event) => event.stopPropagation()}><div className="settings-modal__head"><div><p className="ag-eyebrow">Application preferences</p><h2 id="settings-title">Account Settings</h2></div><button type="button" className="settings-modal__close" onClick={() => setSettingsOpen(false)} aria-label="Close settings"><X size={18} /></button></div><div className="settings-row"><div><strong>Appearance</strong><p>Choose how Agrove looks on this device.</p></div><button type="button" className={`theme-toggle ${darkMode ? 'is-dark' : ''}`} onClick={() => setDarkMode((value) => !value)} aria-pressed={darkMode}><span>{darkMode ? <Moon size={15} /> : <Sun size={15} />}</span>{darkMode ? 'Dark mode' : 'Light mode'}</button></div></section></div>}
      </div>
    </div>
  );
}
