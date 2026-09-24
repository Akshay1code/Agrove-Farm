import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  Leaf,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
  TriangleAlert,
  UserRound,
} from 'lucide-react';
import { recoverUsername } from '../services/authRecovery';
import '../styles/forgot-username.css';

const QUESTIONS = [
  {
    key: 'email',
    label: 'What is your registered email?',
    placeholder: 'you@example.com',
    type: 'email',
    icon: Mail,
    autoComplete: 'email',
    validate: (value) => {
      if (!value.trim()) return 'Please enter your registered email.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return 'Please enter a valid email address.';
      }
      return '';
    },
  },
  {
    key: 'mobileNo',
    label: 'What is your registered mobile number?',
    placeholder: '10-digit mobile number',
    type: 'tel',
    icon: Phone,
    autoComplete: 'tel',
    validate: (value) => {
      if (!value.trim()) return 'Please enter your registered mobile number.';
      if (!/^\d{10}$/.test(value.trim())) {
        return 'Please enter a valid 10-digit mobile number.';
      }
      return '';
    },
  },
];

export default function ForgotUsername() {
  const navigate = useNavigate();
  const [stage, setStage] = useState('intro'); // intro | questions | verifying | success | error
  const [qIndex, setQIndex] = useState(0);
  const [direction, setDirection] = useState('forward');
  const [answers, setAnswers] = useState({ email: '', mobileNo: '' });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const currentQuestion = QUESTIONS[qIndex];

  const handleChange = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const goNext = () => {
    const value = answers[currentQuestion.key];
    const error = currentQuestion.validate(value);
    if (error) {
      setErrors((prev) => ({ ...prev, [currentQuestion.key]: error }));
      return;
    }
    if (qIndex < QUESTIONS.length - 1) {
      setDirection('forward');
      setQIndex((index) => index + 1);
    } else {
      submit();
    }
  };

  const goBack = () => {
    if (qIndex === 0) {
      setStage('intro');
      return;
    }
    setDirection('back');
    setQIndex((index) => index - 1);
  };

  const submit = async () => {
    setStage('verifying');
    try {
      const data = await recoverUsername(answers);
      setResult(data);
      setStage('success');
    } catch {
      // Intentionally generic per the UX spec — never surface raw backend
      // error text to the user.
      setStage('error');
    }
  };

  const retry = () => {
    setErrors({});
    setQIndex(0);
    setDirection('forward');
    setStage('questions');
  };

  const copyUsername = async () => {
    if (!result?.username) return;
    try {
      await navigator.clipboard.writeText(result.username);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — silently ignore, the username is still visible to copy manually.
    }
  };

  return (
    <main className="fu">
      <div className="fu__card" key={stage}>
        <Link to="/auth" className="fu__back">
          <ArrowLeft size={15} /> Back to Login
        </Link>

        {stage === 'intro' && (
          <div className="fu__panel fu__panel--intro">
            <span className="fu__icon-badge">
              <Leaf size={20} />
            </span>
            <h1>Find Your Username</h1>
            <p>
              Forgot your username? No worries. We&apos;ll verify a few details and help you
              recover your Agrove Farm username.
            </p>
            <button type="button" className="fu__primary" onClick={() => setStage('questions')}>
              Continue <ArrowRight size={15} />
            </button>
          </div>
        )}

        {stage === 'questions' && (
          <div className="fu__panel fu__panel--question">
            <div className="fu__progress">
              <span className="fu__progress-label">
                Question {qIndex + 1} of {QUESTIONS.length}
              </span>
              <span className="fu__progress-dots">
                {QUESTIONS.map((question, index) => (
                  <span
                    key={question.key}
                    className={`fu__dot ${index === qIndex ? 'is-active' : ''} ${
                      index < qIndex ? 'is-done' : ''
                    }`}
                  />
                ))}
              </span>
            </div>

            <div className="fu__question-viewport">
              <div key={currentQuestion.key} className={`fu__question fu__question--${direction}`}>
                <span className="fu__icon-badge fu__icon-badge--sm">
                  <currentQuestion.icon size={17} />
                </span>
                <label className="fu__field">
                  <span>{currentQuestion.label}</span>
                  <input
                    type={currentQuestion.type}
                    autoComplete={currentQuestion.autoComplete}
                    placeholder={currentQuestion.placeholder}
                    value={answers[currentQuestion.key]}
                    onChange={(event) => handleChange(currentQuestion.key, event.target.value)}
                    autoFocus
                  />
                </label>
                {errors[currentQuestion.key] && (
                  <p className="fu__error-text">{errors[currentQuestion.key]}</p>
                )}
              </div>
            </div>

            <div className="fu__nav">
              <button type="button" className="fu__ghost" onClick={goBack}>
                <ArrowLeft size={15} /> Back
              </button>
              <button type="button" className="fu__primary" onClick={goNext}>
                {qIndex < QUESTIONS.length - 1 ? 'Next' : 'Verify'} <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {stage === 'verifying' && (
          <div className="fu__panel fu__panel--verifying">
            <span className="fu__icon-badge fu__icon-badge--spin">
              <Loader2 size={22} />
            </span>
            <h1>Verifying Your Details</h1>
            <p>Please wait while we securely verify your information.</p>
          </div>
        )}

        {stage === 'success' && result && (
          <div className="fu__panel fu__panel--success">
            <span className="fu__result-badge">
              <ShieldCheck size={13} /> Identity Verified
            </span>
            <h1>You&apos;ve Found Your Farm Handle!</h1>
            <p>
              Welcome back to your Agrove Farm digital identity
              {result.name ? `, ${result.name}` : ''}.
            </p>

            <div className="fu__pass">
              <div className="fu__pass-top">
                <span className="fu__pass-brand">
                  <Sprout size={16} /> Agrove Pass
                </span>
                <span className="fu__pass-verified">
                  <BadgeCheck size={13} /> Verified Grower
                </span>
              </div>

              <div className="fu__pass-identity">
                <span className="fu__pass-avatar">
                  <UserRound size={22} />
                </span>
                <div>
                  <strong>
                    {result.name || 'Agrove Farmer'}
                    {result.nickname && <em className="fu__pass-nickname">{result.nickname}</em>}
                  </strong>
                  <span>
                    {result.location ? (
                      <>
                        <MapPin size={11} /> {result.location}
                      </>
                    ) : (
                      'Digital Farmer Identity'
                    )}
                  </span>
                </div>
              </div>

              <div className="fu__pass-divider" />

              <div className="fu__pass-username">
                <span>Your Agrove Username</span>
                <div className="fu__pass-username-row">
                  <strong>@{result.username}</strong>
                  <button type="button" className="fu__copy" onClick={copyUsername}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="fu__pass-divider" />

              <p className="fu__pass-footer">Agrove Farm Digital Identity</p>
            </div>

            <div className="fu__success-actions">
              <button type="button" className="fu__primary" onClick={() => navigate('/auth')}>
                Continue to Login <ArrowRight size={15} />
              </button>
              <button type="button" className="fu__ghost" onClick={copyUsername}>
                {copied ? 'Copied' : 'Copy Username'}
              </button>
            </div>
          </div>
        )}

        {stage === 'error' && (
          <div className="fu__panel fu__panel--error">
            <span className="fu__icon-badge fu__icon-badge--warn">
              <TriangleAlert size={20} />
            </span>
            <h1>We Couldn&apos;t Verify Your Information</h1>
            <p>
              Some of the information you entered doesn&apos;t match our records. Please check
              your answers and try again.
            </p>
            <div className="fu__success-actions">
              <button type="button" className="fu__primary" onClick={retry}>
                Try Again
              </button>
              <Link to="/auth" className="fu__ghost fu__ghost--link">
                Back to Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
