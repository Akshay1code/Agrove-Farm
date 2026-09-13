import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Leaf, Lock, Mail, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const isSignup = mode === 'signup';

  const changeMode = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
  };

  return (
    <main className={`auth ${isSignup ? 'auth--signup' : 'auth--login'}`}>
      <div className="auth__stage">
        {/* Diprella-style moving green panel. It deliberately expands first,
            then travels across the form, then settles into its new position. */}
        <section className="auth__switch-panel" aria-hidden="true">
          <div className="auth__circle auth__circle--large" />
          <div className="auth__circle auth__circle--small" />

          <div className={`auth__switch-copy ${!isSignup ? 'is-visible' : 'is-hidden'}`}>
            <Leaf size={17} className="auth__switch-leaf" />
            <h2>Welcome back!</h2>
            <p>Keep your farm decisions connected and continue managing your fields.</p>
            <button type="button" onClick={() => changeMode('signup')}>
              SIGN UP <ArrowRight size={15} />
            </button>
          </div>

          <div className={`auth__switch-copy ${isSignup ? 'is-visible' : 'is-hidden'}`}>
            <Leaf size={17} className="auth__switch-leaf" />
            <h2>Hello, farmer!</h2>
            <p>Create your Agrove account and start your smarter farm workspace.</p>
            <button type="button" onClick={() => changeMode('login')}>
              LOG IN <ArrowLeft size={15} />
            </button>
          </div>
        </section>

        <section className="auth__form auth__form--login" aria-hidden={isSignup}>
          <div className="auth__form-inner">
            <Link to="/" className="auth__back">
              <ArrowLeft size={15} /> Back to Agrove
            </Link>

            <div className="auth__brand">
              <img src="/logo.svg" alt="Agrove" />
              <span>Agrove</span>
            </div>

            <div className="auth__heading">
              <p className="auth__kicker">AGROVE FARM</p>
              <h1>Log in</h1>
              <p>Enter your details to continue to your farm workspace.</p>
            </div>

            <form className="auth__fields" onSubmit={(event) => event.preventDefault()}>
              <label>
                <span>Username</span>
                <div className="auth__input">
                  <Mail size={17} />
                  <input type="text" placeholder="Enter your username" autoComplete="username" />
                </div>
              </label>

              <label>
                <span>Password</span>
                <div className="auth__input">
                  <Lock size={17} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="auth__eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>

              <div className="auth__helper">
                <label className="auth__remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <button type="button" className="auth__link">Forgot password?</button>
              </div>

              <button type="submit" className="auth__submit">SIGN IN</button>
            </form>

            <p className="auth__footer">
              New to Agrove? <button type="button" onClick={() => changeMode('signup')}>Create an account</button>
            </p>
          </div>
        </section>

        <section className="auth__form auth__form--signup" aria-hidden={!isSignup}>
          <div className="auth__form-inner">
            <Link to="/" className="auth__back">
              <ArrowLeft size={15} /> Back to Agrove
            </Link>

            <div className="auth__brand">
              <img src="/logo.svg" alt="Agrove" />
              <span>Agrove</span>
            </div>

            <div className="auth__heading">
              <p className="auth__kicker">AGROVE FARM</p>
              <h1>Create account</h1>
              <p>Enter your personal details and start your farm workspace.</p>
            </div>

            <form className="auth__fields" onSubmit={(event) => event.preventDefault()}>
              <label>
                <span>Nickname</span>
                <div className="auth__input">
                  <UserRound size={17} />
                  <input type="text" placeholder="Your name" autoComplete="name" />
                </div>
              </label>

              <label>
                <span>Email</span>
                <div className="auth__input">
                  <Mail size={17} />
                  <input type="email" placeholder="you@example.com" autoComplete="email" />
                </div>
              </label>

              <label>
                <span>Password</span>
                <div className="auth__input">
                  <Lock size={17} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="auth__eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>

              <button type="submit" className="auth__submit">SIGN UP</button>
            </form>

            <p className="auth__footer">
              Already have an account? <button type="button" onClick={() => changeMode('login')}>Log in</button>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
