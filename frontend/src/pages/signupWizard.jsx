import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { authService } from '../services/authService';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Fingerprint,
  Lock,
  Mail,
  MapPin,
  Phone,
  Smile,
  Sprout,
} from 'lucide-react';
import '../styles/signup-wizard.css';

const POPULAR_REGIONS = ['Indore, MP', 'Nashik, MH', 'Ludhiana, PB', 'Guntur, AP'];

const STEPS = [
  {
    key: 'identity',
    kicker: 'STEP 1 OF 4 • IDENTITY',
    shortLabel: 'Identity',
    icon: Smile,
    title: 'What should we call you, Kisan?',
    fields: ['name', 'nickname', 'age'],
  },
  {
    key: 'reach',
    kicker: 'STEP 2 OF 4 • REACH & FIELDS',
    shortLabel: 'Reach & Fields',
    icon: MapPin,
    title: 'Where does your harvest grow?',
    fields: ['location', 'mobileNo'],
  },
  {
    key: 'identity-digital',
    kicker: 'STEP 3 OF 4 • DIGITAL IDENTITY',
    shortLabel: 'Digital Identity',
    icon: Fingerprint,
    title: 'Create your Agrove digital identity',
    fields: ['username', 'email'],
  },
  {
    key: 'security',
    kicker: 'STEP 4 OF 4 • SECURITY',
    shortLabel: 'Security',
    icon: Lock,
    title: 'Secure your Agrove account',
    fields: ['password', 'confirmPassword'],
  },
];

const emptyForm = {
  name: '',
  nickname: '',
  age: '',
  location: '',
  mobileNo: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function validateField(key, value, form) {
  switch (key) {
    case 'name':
      return value.trim() ? '' : 'Please enter your full name.';
    case 'age':
      if (!value) return '';
      return Number(value) >= 18 ? '' : 'Age must be 18 or above.';
    case 'location':
      return value.trim() ? '' : 'Please enter your farm location.';
    case 'mobileNo':
      if (!value.trim()) return 'Please enter your mobile number.';
      return /^\d{10}$/.test(value.trim()) ? '' : 'Enter a valid 10-digit mobile number.';
    case 'username':
      return value.trim().length >= 3 ? '' : 'Choose a username with at least 3 characters.';
    case 'email':
      if (!value.trim()) return 'Please enter your email.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address.';
    case 'password':
      return value.length >= 6 ? '' : 'Password must be at least 6 characters.';
    case 'confirmPassword':
      return value === form.password ? '' : 'Passwords do not match.';
    default:
      return '';
  }
}

export default function SignupWizard({ onBackToLogin }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const step = STEPS[activeIndex];
  const isLast = activeIndex === STEPS.length - 1;

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const goTo = (index) => {
    if (index < 0 || index >= STEPS.length || index === activeIndex) return;
    if (index < activeIndex) {
      setActiveIndex(index);
      return;
    }
    // Moving forward validates every field on the current step first.
    const stepErrors = {};
    step.fields.forEach((key) => {
      const message = validateField(key, form[key], form);
      if (message) stepErrors[key] = message;
    });
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      return;
    }
    setActiveIndex(index);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const stepErrors = {};
    step.fields.forEach((key) => {
      const message = validateField(key, form[key], form);
      if (message) stepErrors[key] = message;
    });
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      return;
    }
    
    try {
      await authService.signup(form);
      toast.success('Account created successfully! You can now log in.');
      onBackToLogin();
    } catch (error) {
      toast.error(error.message || 'Failed to sign up');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd' || e.key.toLowerCase() === 's') {
        goTo(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a' || e.key.toLowerCase() === 'w') {
        goTo(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, form]);

  return (
    <main className="auth wiz-page">
      <div className="wiz">
        <div className="wiz__hint">
          <button
            type="button"
            className="wiz__hint-arrow"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous step"
          >
            <ChevronLeft size={15} />
          </button>
          
          <button
            type="button"
            className="wiz__hint-arrow"
            onClick={() => goTo(activeIndex + 1)}
            disabled={isLast}
            aria-label="Next step"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="wiz__deck">
          {STEPS.map((s, index) => {
            const offset = index - activeIndex;
            let posClass = 'wiz__card--hidden';
            if (offset === 0) posClass = 'wiz__card--active';
            else if (offset === -1) posClass = 'wiz__card--prev';
            else if (offset === 1) posClass = 'wiz__card--next';

            const Icon = s.icon;

            return (
              <div className={`wiz__card ${posClass}`} key={s.key} aria-hidden={offset !== 0}>
                <div className="wiz__card-head">
                  <span className="wiz__icon-badge">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="wiz__kicker">{s.kicker}</p>
                    <h2>{s.title}</h2>
                  </div>
                  <span className="wiz__progress">{index + 1}/{STEPS.length}</span>
                </div>

                {offset === 0 && (
                  <form className="wiz__form" onSubmit={handleSubmit}>
                    {s.key === 'identity' && (
                      <>
                        <label className="wiz__field">
                          <span>What is your full name? *</span>
                          <input
                            type="text"
                            placeholder="e.g. Ramesh Chandra Patel"
                            value={form.name}
                            onChange={(e) => setField('name', e.target.value)}
                          />
                          <em className="wiz__hint-text">This is how we&apos;ll address you across Agrove.</em>
                          {errors.name && <p className="wiz__error">{errors.name}</p>}
                        </label>

                        <div className="wiz__field-row">
                          <label className="wiz__field">
                            <span>What do family &amp; village folks call you?</span>
                            <input
                              type="text"
                              placeholder="e.g. Chacha, Bhau, Anna"
                              value={form.nickname}
                              onChange={(e) => setField('nickname', e.target.value)}
                            />
                          </label>

                          <label className="wiz__field wiz__field--narrow">
                            <span>Age</span>
                            <input
                              type="number"
                              min="0"
                              placeholder="e.g. 45"
                              value={form.age}
                              onChange={(e) => setField('age', e.target.value)}
                            />
                            {errors.age && <p className="wiz__error">{errors.age}</p>}
                          </label>
                        </div>
                      </>
                    )}

                    {s.key === 'reach' && (
                      <>
                        <label className="wiz__field">
                          <span>Farm Location (District, State or Tehsil) *</span>
                          <div className="wiz__input">
                            <MapPin size={16} />
                            <input
                              type="text"
                              placeholder="e.g. Indore, Madhya Pradesh (Depalpur Tehsil)"
                              value={form.location}
                              onChange={(e) => setField('location', e.target.value)}
                            />
                          </div>
                          {errors.location && <p className="wiz__error">{errors.location}</p>}
                        </label>

                        <div className="wiz__chips">
                          <span>Popular regions:</span>
                          {POPULAR_REGIONS.map((region) => (
                            <button
                              type="button"
                              key={region}
                              className="wiz__chip"
                              onClick={() => setField('location', region)}
                            >
                              {region}
                            </button>
                          ))}
                        </div>

                        <label className="wiz__field">
                          <span>Which mobile number should we use to reach you? *</span>
                          <div className="wiz__phone">
                            <span className="wiz__phone-code">
                              <Phone size={14} /> +91
                            </span>
                            <input
                              type="tel"
                              placeholder="98765 43210"
                              value={form.mobileNo}
                              onChange={(e) => setField('mobileNo', e.target.value)}
                            />
                          </div>
                          <em className="wiz__hint-text">This number will be linked to your Agrove account.</em>
                          {errors.mobileNo && <p className="wiz__error">{errors.mobileNo}</p>}
                        </label>
                      </>
                    )}

                    {s.key === 'identity-digital' && (
                      <>
                        <label className="wiz__field">
                          <span>Choose your unique farmer handle *</span>
                          <div className="wiz__input">
                            <Sprout size={16} />
                            <input
                              type="text"
                              placeholder="e.g. ramesh_krishi"
                              value={form.username}
                              onChange={(e) => setField('username', e.target.value.replace(/\s+/g, '_'))}
                            />
                          </div>
                          <em className="wiz__hint-text">
                            {form.username ? `Your handle: @${form.username}` : 'This becomes your unique Agrove ID.'}
                          </em>
                          {errors.username && <p className="wiz__error">{errors.username}</p>}
                        </label>

                        <label className="wiz__field">
                          <span>Where can we send your advisory updates? *</span>
                          <div className="wiz__input">
                            <Mail size={16} />
                            <input
                              type="email"
                              placeholder="you@example.com"
                              value={form.email}
                              onChange={(e) => setField('email', e.target.value)}
                            />
                          </div>
                          {errors.email && <p className="wiz__error">{errors.email}</p>}
                        </label>
                      </>
                    )}

                    {s.key === 'security' && (
                      <>
                        <label className="wiz__field">
                          <span>Create a password *</span>
                          <div className="wiz__input">
                            <Lock size={16} />
                            <input
                              type={showPassword ? 'text' : 'password'}
                              placeholder="At least 6 characters"
                              value={form.password}
                              onChange={(e) => setField('password', e.target.value)}
                            />
                            <button
                              type="button"
                              className="wiz__eye"
                              onClick={() => setShowPassword((v) => !v)}
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                          {errors.password && <p className="wiz__error">{errors.password}</p>}
                        </label>

                        <label className="wiz__field">
                          <span>Confirm password *</span>
                          <div className="wiz__input">
                            <Lock size={16} />
                            <input
                              type={showConfirm ? 'text' : 'password'}
                              placeholder="Re-enter your password"
                              value={form.confirmPassword}
                              onChange={(e) => setField('confirmPassword', e.target.value)}
                            />
                            <button
                              type="button"
                              className="wiz__eye"
                              onClick={() => setShowConfirm((v) => !v)}
                              aria-label={showConfirm ? 'Hide password' : 'Show password'}
                            >
                              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                          {errors.confirmPassword && <p className="wiz__error">{errors.confirmPassword}</p>}
                        </label>

                        <p className="wiz__trust">Your details stay private to your account.</p>
                      </>
                    )}

                    <div className="wiz__nav">
                      {activeIndex > 0 ? (
                        <button type="button" className="wiz__ghost" onClick={() => goTo(activeIndex - 1)}>
                          <ArrowLeft size={15} /> Previous
                        </button>
                      ) : (
                        <span />
                      )}
                      {isLast ? (
                        <button type="submit" className="wiz__primary">
                          Create Account <ArrowRight size={15} />
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="wiz__primary"
                          onClick={() => goTo(activeIndex + 1)}
                        >
                          Next: {STEPS[activeIndex + 1].shortLabel} <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>

        <p className="wiz__switch">
          Already registered with Agrove?{' '}
          <button type="button" onClick={onBackToLogin}>
            Log In to Advisory <ArrowRight size={14} />
          </button>
        </p>
      </div>
    </main>
  );
}
