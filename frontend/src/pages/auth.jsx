import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authService } from '../services/authService';
import SignupWizard from './signupWizard';
import {
  ArrowRight,
  CircleHelp,
  Eye,
  EyeOff,
  Leaf,
  Lock,
  Mail,
  MapPinned,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
} from 'lucide-react';

import '../styles/auth.css';

const LOGIN_FEATURES = [
  {
    icon: MapPinned,
    title: 'Precision Field Tracking',
    description:
      'Geo-mapped acres, crop rotation logs and seed dosage calculators.',
  },
  {
    icon: Sprout,
    title: 'Smart Advisory',
    description:
      'Micro-climate weather warnings and pest alert recommendations.',
  },
  {
    icon: Leaf,
    title: 'Activity Records',
    description:
      'Log irrigation, sowing and harvest activity as it happens.',
  },
];

export default function Auth() {
  const location = useLocation();
  const [mode, setMode] = useState(location.state?.mode || 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const isSignup = mode === 'signup';

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await authService.login(username, password);
      toast.success('Logged in successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.log(error)
      toast.error(error || 'Failed to login');
    }
  };

  const handleDemoLogin = () => {
    setUsername('demo_user');
    setPassword('demo_password');
    setTimeout(() => {
      navigate('/dashboard');
    }, 600);
  };

  const changeMode = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
  };

  if (isSignup) {
    return (
      <SignupWizard
        onBackToLogin={(createdUser) => {
          if (createdUser && typeof createdUser === 'string') {
            setUsername(createdUser);
          }
          changeMode('login');
        }}
      />
    );
  }

  return (
    <main className="auth">
      <div className="auth__stage">
        <header className="auth__topbar">
          <div className="auth__brand">
            <img src="/logo.svg" alt="Agrove" />
            <span>
              Agrove Farm
              <em>Digital Farm Advisory</em>
            </span>
          </div>

          <div className="auth__topbar-right">
            <span className="auth__topbar-pill">
              <Leaf size={13} /> Empowering India&apos;s Farmers
            </span>

            <button type="button" className="auth__help">
              <CircleHelp size={14} /> Need Help?
            </button>
          </div>
        </header>

        <div className="auth__body">
          <section className="auth__card">
            <div className="auth__card-inner" key={mode}>
              <span className="auth__icon-badge">
                <Leaf size={20} />
              </span>

              <div className="auth__heading">
                <h1>Welcome Back</h1>
                <p>
                  Log in to manage your field records, crops &amp; advisory.
                </p>
              </div>

              <form
                className="auth__fields"
                onSubmit={handleLogin}
              >
                <label>
                  <span>Username</span>

                  <div className="auth__input">
                    <Mail size={17} />

                    <input
                      type="text"
                      placeholder="Enter your username"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </div>
                </label>

                <label>
                  <div className="auth__label-row">
                    <span>Password</span>
                    <Link to="#" className="auth__link">
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="auth__input">
                    <Lock size={17} />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                      type="button"
                      className="auth__eye"
                      onClick={() =>
                        setShowPassword((value) => !value)
                      }
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>
                </label>

                <div className="auth__helper">
                  <label className="auth__remember">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>

                  <Link
                    to="/forgot-username"
                    className="auth__link"
                  >
                    Forgot username?
                  </Link>
                </div>

                <button type="submit" className="auth__submit">
                  Log in to Advisory <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="auth__submit"
                  style={{
                    marginTop: '0.75rem',
                    backgroundColor: 'transparent',
                    color: 'var(--green-600, #16a34a)',
                    border: '1px solid var(--green-600, #16a34a)',
                  }}
                  onClick={handleDemoLogin}
                >
                  Demo Credentials <Sparkles size={16} />
                </button>
              </form>

              <div className="auth__trust">
                <span>
                  <ShieldCheck size={13} /> 256-bit encrypted
                </span>

                <span>
                  <RefreshCcw size={13} /> Real-time sync
                </span>
              </div>

              <p className="auth__switch-line">
                New to Agrove?{' '}
                <button
                  type="button"
                  onClick={() => changeMode('signup')}
                >
                  Create an account
                </button>
              </p>
            </div>
          </section>

          <section className="auth__info" aria-hidden="true">
            <div className="auth__info-inner" key={mode}>
              <span className="auth__switch-eyebrow">
                <Sparkles size={13} /> Next-Gen Agricultural Intelligence
              </span>

              <h2>
                Cultivating Prosperity for Modern Indian Agriculture
              </h2>

              <p>
                Connect field records, seasonal weather intelligence and
                personalised agronomic schedules into one intuitive advisory
                hub built for farmers.
              </p>

              <div className="auth__info-cards">
                {LOGIN_FEATURES.map(
                  ({ icon: Icon, title, description }) => (
                    <div
                      className="auth__info-card"
                      key={title}
                    >
                      <span className="auth__info-card-icon">
                        <Icon size={16} />
                      </span>

                      <strong>{title}</strong>
                      <em>{description}</em>
                    </div>
                  )
                )}
              </div>

              <div className="auth__info-footer">
                <span className="auth__info-badge">
                  <Users size={13} /> Trusted Across Rural India
                </span>

                <span className="auth__info-badge">
                  <Leaf size={13} /> Built for Every Farm Size
                </span>
              </div>
            </div>
          </section>
        </div>

        <footer className="auth__bottombar">
          <p className="auth__tagline">
            JAI JAWAN, JAI KISAN • SUSTAINABLE HARVESTS
          </p>

          <div className="auth__bottombar-row">
            <span>
              © 2026 Agrove Farm Management. All rights reserved.
            </span>

            <span className="auth__bottombar-links">
              <Link to="/">Back to Agrove</Link>
              <span aria-hidden="true">•</span>
              <a href="#">Privacy Policy</a>
              <span aria-hidden="true">•</span>
              <a href="#">Terms of Service</a>
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}