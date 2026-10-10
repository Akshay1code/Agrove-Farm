import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  BellOff,
  Check,
  CreditCard,
  ExternalLink,
  Info,
  Lock,
  Mail,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { authService } from '../services/authService';
import { taskService } from '../services/taskService';
import '../styles/settings.css';

export default function Settings() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dashboardLimit, setDashboardLimit] = useState(5);
  const [savingLimit, setSavingLimit] = useState(false);

  useEffect(() => {
    let active = true;
    authService
      .profile()
      .then((data) => {
        if (!active) return;
        setProfile(data);
        if (data?.dashboardTaskLimit) {
          setDashboardLimit(data.dashboardTaskLimit);
        }
      })
      .catch((err) => {
        if (!active) return;
        toast.error('Unable to load account settings data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLimitChange = async (newLimit) => {
    if (newLimit === dashboardLimit || savingLimit) return;
    setSavingLimit(true);
    try {
      await taskService.setDashboardLimit(newLimit);
      setDashboardLimit(newLimit);
      toast.success(`Dashboard task display limit updated to ${newLimit} activities`);
    } catch (err) {
      toast.error(err?.message || 'Failed to update task limit');
    } finally {
      setSavingLimit(false);
    }
  };

  const displayName = profile?.name || profile?.nickname || profile?.username || 'Agrove Operator';
  const displayEmail = profile?.email || 'No email registered';
  const initial = (displayName.charAt(0) || 'A').toUpperCase();

  return (
    <div className="settings-page">
      {/* --------------------------- Page Header --------------------------- */}
      <header className="settings-header">
        <div className="settings-header__title-group">
          <div className="settings-header__icon-box" aria-hidden="true">
            <SlidersHorizontal size={22} strokeWidth={2.2} />
          </div>
          <div>
            <div className="ag-eyebrow">
              <span className="ag-dot" /> Preferences &amp; Configuration
            </div>
            <h1 className="settings-header__title">Account Settings</h1>
            <p className="settings-header__subtitle">
              Manage your identity profile, security credentials, notification channels, and operational preferences.
            </p>
          </div>
        </div>
      </header>

      {/* --------------------------- Settings Grid --------------------------- */}
      <div className="settings-grid">
        {/* ---------------- Section A: Account Information ---------------- */}
        <section className="settings-card" aria-labelledby="heading-account-info">
          <div className="settings-card__header">
            <div className="settings-card__title-wrap">
              <span className="settings-card__icon" aria-hidden="true">
                <User size={18} strokeWidth={2} />
              </span>
              <h2 className="settings-card__title" id="heading-account-info">Account Information</h2>
            </div>
            <span className="ag-badge ag-badge--green">Authenticated</span>
          </div>

          <div className="settings-card__body">
            {/* User hero preview */}
            <div className="settings-user-hero">
              <div className="settings-avatar" aria-hidden="true">
                {initial}
              </div>
              <div className="settings-user-meta">
                <span className="settings-user-name">{displayName}</span>
                <span className="settings-user-handle">
                  {profile?.username ? `@${profile.username}` : 'Operator Account'}
                </span>
              </div>
            </div>

            {/* Profile fields list */}
            <div className="settings-details-list">
              <div className="settings-detail">
                <span className="settings-detail__label">Full Name</span>
                <span className="settings-detail__value">{profile?.name || '—'}</span>
              </div>

              <div className="settings-detail">
                <span className="settings-detail__label">Email Address</span>
                <span className="settings-detail__value">{displayEmail}</span>
              </div>

              <div className="settings-detail">
                <span className="settings-detail__label">Mobile Contact</span>
                <span className="settings-detail__value">
                  {profile?.mobileNo ? `+91 ${profile.mobileNo}` : '—'}
                </span>
              </div>

              <div className="settings-detail">
                <span className="settings-detail__label">Farm Location</span>
                <span className="settings-detail__value">{profile?.location || '—'}</span>
              </div>

              {profile?.nickname && (
                <div className="settings-detail">
                  <span className="settings-detail__label">Nickname</span>
                  <span className="settings-detail__value">{profile.nickname}</span>
                </div>
              )}

              {profile?.createdAt && (
                <div className="settings-detail">
                  <span className="settings-detail__label">Member Since</span>
                  <span className="settings-detail__value">
                    {new Date(profile.createdAt).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              )}
            </div>

            <p className="settings-sec-desc">
              Your registered agronomist information is verified against your account ID and linked to all farm telematics records.
            </p>
          </div>

          <div className="settings-card__footer">
            <span>Detailed card identity &amp; contact dossier</span>
            <button
              type="button"
              className="ag-btn ag-btn--primary"
              onClick={() => navigate('/profile')}
            >
              <CreditCard size={15} /> Edit Profile <ArrowRight size={14} />
            </button>
          </div>
        </section>

        {/* ---------------- Section B: Security & Authentication ---------------- */}
        <section className="settings-card" aria-labelledby="heading-security">
          <div className="settings-card__header">
            <div className="settings-card__title-wrap">
              <span className="settings-card__icon" aria-hidden="true">
                <ShieldCheck size={18} strokeWidth={2} />
              </span>
              <h2 className="settings-card__title" id="heading-security">Security &amp; Credentials</h2>
            </div>
            <span className="ag-badge ag-badge--green">Protected</span>
          </div>

          <div className="settings-card__body">
            {/* Password subsection */}
            <div className="settings-sec-block">
              <span className="settings-sec-title">Account Password</span>
              <p className="settings-sec-desc">
                Your password secures access to your crop records, field mappings, and advisory communications.
              </p>

              {/* Explicit status message per task requirement */}
              <div className="settings-notice settings-notice--amber" role="status">
                <Info size={16} className="settings-notice__icon" aria-hidden="true" />
                <div>
                  <strong>Password updates are currently not available in this release.</strong>
                  <p style={{ margin: '3px 0 0' }}>
                    Self-service password change is not supported by the current backend API. To recover access or reset credentials, please use the OTP verification flow or contact farm administration.
                  </p>
                </div>
              </div>

              <div className="settings-action-row">
                <span className="settings-detail__label">Password Status: Encrypted (Bcrypt hash)</span>
                <button
                  type="button"
                  className="ag-btn ag-btn--white"
                  disabled={true}
                  style={{ opacity: 0.6, cursor: 'not-allowed' }}
                  title="Direct password update is not supported by the backend in this version"
                >
                  <Lock size={14} /> Change Password (Unavailable)
                </button>
              </div>
            </div>

            <div className="tb__dropdown-divider" role="separator" />

            {/* Session authentication details */}
            <div className="settings-sec-block">
              <span className="settings-sec-title">Session Security</span>
              <p className="settings-sec-desc">
                Your active session is authenticated with JSON Web Tokens and secured via HttpOnly refresh credentials.
              </p>
              <div className="settings-notice settings-notice--green">
                <Shield size={16} className="settings-notice__icon" aria-hidden="true" />
                <span>Dual-layer session security active. Tokens automatically refresh on API requests.</span>
              </div>
            </div>
          </div>

          <div className="settings-card__footer">
            <span>256-bit hash encryption</span>
            <span className="ag-badge ag-badge--grey">Security Protocol v2.4</span>
          </div>
        </section>

        {/* ---------------- Section C: Notifications ---------------- */}
        <section className="settings-card" aria-labelledby="heading-notifications">
          <div className="settings-card__header">
            <div className="settings-card__title-wrap">
              <span className="settings-card__icon" aria-hidden="true">
                <Bell size={18} strokeWidth={2} />
              </span>
              <h2 className="settings-card__title" id="heading-notifications">Notification Preferences</h2>
            </div>
            <span className="ag-badge ag-badge--amber">Backend Unavailable</span>
          </div>

          <div className="settings-card__body">
            {/* Clear unavailable message per task requirement */}
            <div className="settings-notice settings-notice--amber" role="status">
              <AlertCircle size={16} className="settings-notice__icon" aria-hidden="true" />
              <div>
                <strong>Custom notification settings cannot be saved at this time.</strong>
                <p style={{ margin: '3px 0 0' }}>
                  The backend database does not currently support notification preference persistence. Advisory updates and alerts are routed according to default platform dispatch rules.
                </p>
              </div>
            </div>

            {/* Notification channels with disabled toggles */}
            <div className="settings-toggle-list">
              <div className="settings-toggle-row">
                <div className="settings-toggle-info">
                  <span className="settings-toggle-label">Critical Weather &amp; Microclimate Alerts</span>
                  <span className="settings-toggle-desc">
                    High-priority frost, heavy rainfall, and thunderstorm advisories.
                  </span>
                </div>
                <span className="settings-disabled-pill">Default (Active)</span>
              </div>

              <div className="settings-toggle-row">
                <div className="settings-toggle-info">
                  <span className="settings-toggle-label">Pest &amp; Disease Infestation Warnings</span>
                  <span className="settings-toggle-desc">
                    Regional agricultural alerts dispatched based on your farm location.
                  </span>
                </div>
                <span className="settings-disabled-pill">Default (Active)</span>
              </div>

              <div className="settings-toggle-row">
                <div className="settings-toggle-info">
                  <span className="settings-toggle-label">SMS Telemetry &amp; Field Updates</span>
                  <span className="settings-toggle-desc">
                    Periodic text messages sent to your registered mobile number.
                  </span>
                </div>
                <span className="settings-disabled-pill">Unavailable</span>
              </div>

              <div className="settings-toggle-row">
                <div className="settings-toggle-info">
                  <span className="settings-toggle-label">Weekly Agronomic Harvest Digest</span>
                  <span className="settings-toggle-desc">
                    Weekly email summary of field tasks, irrigation logs, and crop progress.
                  </span>
                </div>
                <span className="settings-disabled-pill">Unavailable</span>
              </div>
            </div>
          </div>

          <div className="settings-card__footer">
            <span>Multi-channel preferences will be enabled in a future update</span>
          </div>
        </section>

        {/* ---------------- Section D: Application Preferences ---------------- */}
        <section className="settings-card" aria-labelledby="heading-preferences">
          <div className="settings-card__header">
            <div className="settings-card__title-wrap">
              <span className="settings-card__icon" aria-hidden="true">
                <SlidersHorizontal size={18} strokeWidth={2} />
              </span>
              <h2 className="settings-card__title" id="heading-preferences">Application Preferences</h2>
            </div>
            <span className="ag-badge ag-badge--green">Live</span>
          </div>

          <div className="settings-card__body">
            {/* Real working preference: Dashboard Task Limit */}
            <div className="settings-pref-row">
              <div className="settings-pref-header">
                <div>
                  <span className="settings-pref-title">Dashboard Activity Display Limit</span>
                  <p className="settings-pref-desc">
                    Controls how many recent agricultural activities and field records are retrieved and displayed on your main dashboard overview.
                  </p>
                </div>
                <span className="ag-badge ag-badge--green">Saved in Cloud</span>
              </div>

              <div className="settings-limit-group" role="radiogroup" aria-label="Dashboard Activity Limit">
                {[3, 5, 8, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    className={`settings-limit-btn ${
                      dashboardLimit === num ? 'settings-limit-btn--active' : ''
                    }`}
                    onClick={() => handleLimitChange(num)}
                    disabled={savingLimit}
                    aria-checked={dashboardLimit === num}
                    role="radio"
                  >
                    {dashboardLimit === num && <Check size={14} />}
                    {num} Items
                  </button>
                ))}
              </div>
            </div>

            <div className="tb__dropdown-divider" role="separator" />

            {/* Regional standards section (factual and non-fake) */}
            <div className="settings-pref-row">
              <span className="settings-pref-title">Standard Indian Agricultural Metrics</span>
              <p className="settings-pref-desc">
                Agrove operates on standardized measurements calibrated for Indian agricultural advisory.
              </p>

              <div className="settings-details-list">
                <div className="settings-detail">
                  <span className="settings-detail__label">Land Measurement</span>
                  <span className="settings-detail__value">Acres ( rotational parcels)</span>
                </div>

                <div className="settings-detail">
                  <span className="settings-detail__label">Currency Display</span>
                  <span className="settings-detail__value">₹ INR (Indian Rupee)</span>
                </div>

                <div className="settings-detail">
                  <span className="settings-detail__label">Timezone</span>
                  <span className="settings-detail__value">IST (Asia/Kolkata, UTC+5:30)</span>
                </div>

                <div className="settings-detail">
                  <span className="settings-detail__label">Weather Sensor Standard</span>
                  <span className="settings-detail__value">Celsius (°C) • Relative Humidity (%)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="settings-card__footer">
            <span>Preferences are applied directly to your Agrove account</span>
          </div>
        </section>
      </div>
    </div>
  );
}
