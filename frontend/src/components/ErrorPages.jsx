import React from 'react';
import { useNavigate } from 'react-router-dom';

const ERROR_CONFIG = {
  401: {
    code: '401',
    status: 'UNAUTHORIZED',
    badge: 'SESSION REQUIRED',
    title: 'Authentication required',
    description:
      'Your session is missing, expired, or no longer valid. Please authenticate again to continue managing your farm.',
    accent: 'amber',
    primary: 'Return to Login',
    secondary: 'Go to Home',
  },

  404: {
    code: '404',
    status: 'NOT FOUND',
    badge: 'PAGE NOT FOUND',
    title: 'Field or page not found',
    description:
      'The page you are looking for does not exist or may have been moved. Let’s get you back to your farm.',
    accent: 'green',
    primary: 'Return to Dashboard',
    secondary: 'View My Fields',
  },

  500: {
    code: '500',
    status: 'SERVER ERROR',
    badge: 'SYSTEM ERROR',
    title: 'Something went wrong',
    description:
      'Agrove encountered an unexpected problem. Please try again, or return to your dashboard.',
    accent: 'rose',
    primary: 'Try Again',
    secondary: 'Return to Dashboard',
  },
};

/* ---------- Icons ---------- */

function ShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ag-error-icon"
      aria-hidden="true"
    >
      <path
        d="M12 3 5 6v5c0 4.5 2.9 8.3 7 10 4.1-1.7 7-5.5 7-10V6l-7-3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 8v4M12 15h.01"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HouseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ag-error-icon"
      aria-hidden="true"
    >
      <path
        d="m3 11 9-8 9 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 10v10h14V10M9 20v-6h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ag-error-icon"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="16"
        height="6"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="4"
        y="14"
        width="16"
        height="6"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8 7h.01M8 17h.01M11 7h5M11 17h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------- Main Error Page ---------- */

export default function ErrorPages({ code = 404 }) {
  const navigate = useNavigate();

  const error = ERROR_CONFIG[String(code)] || ERROR_CONFIG[404];

  const handlePrimary = () => {
    if (error.code === '401') {
      /*
       * Your current Agrove frontend does not have a /login route yet.
       * For now, return to the landing page.
       */
      navigate('/');
      return;
    }

    if (error.code === '404') {
      navigate('/dashboard');
      return;
    }

    if (error.code === '500') {
      window.location.reload();
    }
  };

  const handleSecondary = () => {
    if (error.code === '401') {
      navigate('/');
      return;
    }

    if (error.code === '404') {
      navigate('/fields');
      return;
    }

    if (error.code === '500') {
      navigate('/dashboard');
    }
  };

  const getIcon = () => {
    if (error.code === '401') return <ShieldIcon />;
    if (error.code === '404') return <HouseIcon />;
    return <ServerIcon />;
  };

  return (
    <>
      <style>{`
        /* =========================================
           AGROVE ERROR PAGES
           All styles are scoped with ag-error-
           so they don't interfere with other pages.
        ========================================= */

        .ag-error-page {
          min-height: 100vh;
          background:
            radial-gradient(
              circle at 50% -20%,
              rgba(19, 78, 57, 0.08),
              transparent 45%
            ),
            #f8faf9;
          color: #17211d;
          font-family:
            "Plus Jakarta Sans",
            "Inter",
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
          display: flex;
          flex-direction: column;
        }

        .ag-error-header {
          height: 64px;
          border-bottom: 1px solid #e3e9e5;
          background: rgba(255, 255, 255, 0.94);
          display: flex;
          align-items: center;
          padding: 0 32px;
        }

        .ag-error-header-inner {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ag-error-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #134e39;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.4px;
        }

        .ag-error-logo {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: #134e39;
          color: white;
          display: grid;
          place-items: center;
          font-size: 15px;
          font-weight: 800;
        }

        .ag-error-version {
          border: 1px solid #dbe5df;
          background: #f7faf8;
          color: #68766f;
          border-radius: 999px;
          padding: 5px 10px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.4px;
        }

        .ag-error-main {
          width: 100%;
          max-width: 1240px;
          box-sizing: border-box;
          margin: 0 auto;
          padding: 58px 24px 70px;
          flex: 1;
          overflow-x: hidden;
        }

        .ag-error-breadcrumb {
          color: #77837d;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 34px;
        }

        .ag-error-breadcrumb span {
          color: #b0bab5;
          margin: 0 8px;
        }

        .ag-error-hero {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 44px;
        }

        .ag-error-eyebrow {
          color: #134e39;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .ag-error-heading {
          margin: 0;
          color: #18251f;
          font-size: clamp(32px, 5vw, 52px);
          line-height: 1.08;
          letter-spacing: -2px;
          font-weight: 800;
        }

        .ag-error-subheading {
          margin: 15px auto 0;
          max-width: 580px;
          color: #718078;
          font-size: 15px;
          line-height: 1.7;
        }

        .ag-error-grid {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }

        .ag-error-card {
          position: relative;
          width: 100%;
          max-width: 420px;
          box-sizing: border-box;
          min-height: 395px;
          background: #ffffff;
          border: 1px solid #e1e8e4;
          border-radius: 20px;
          padding: 28px;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(20, 50, 38, 0.045);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .ag-error-card::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.5;
          background-image: radial-gradient(
            #d9e2dd 0.7px,
            transparent 0.7px
          );
          background-size: 18px 18px;
          mask-image: linear-gradient(
            to bottom,
            rgba(0,0,0,0.12),
            transparent 45%
          );
        }

        .ag-error-card > * {
          position: relative;
          z-index: 1;
        }

        .ag-error-status-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;

        }

        .ag-error-status {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #68756e;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .ag-error-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .ag-error-card.amber .ag-error-status-dot {
          background: #f59e0b;
        }

        .ag-error-card.green .ag-error-status-dot {
          background: #10b981;
        }

        .ag-error-card.rose .ag-error-status-dot {
          background: #f43f5e;
        }

        .ag-error-code {
          position: absolute;
          left: 50%;
          top: 44px;
          transform: translateX(-50%);
          color: #edf2ef;
          font-size: 84px;
          line-height: 1;
          font-weight: 900;
          letter-spacing: -6px;
          user-select: none;
        }

        .ag-error-icon-box {
          width: 78px;
          height: 78px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          margin-top: 34px;
          margin-bottom: 22px;
        }

        .ag-error-card.amber .ag-error-icon-box {
          background: #fff7e8;
          color: #d88900;
        }

        .ag-error-card.green .ag-error-icon-box {
          background: #eaf8f1;
          color: #134e39;
        }

        .ag-error-card.rose .ag-error-icon-box {
          background: #fff0f3;
          color: #d92f50;
        }

        .ag-error-icon {
          width: 34px;
          height: 34px;
        }

        .ag-error-badge {
          align-self: flex-start;
          border-radius: 999px;
          padding: 5px 9px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.7px;
          margin-bottom: 11px;
        }

        .ag-error-card.amber .ag-error-badge {
          color: #a56600;
          background: #fff4d9;
        }

        .ag-error-card.green .ag-error-badge {
          color: #08734e;
          background: #e5f7ef;
        }

        .ag-error-card.rose .ag-error-badge {
          color: #bd2947;
          background: #ffe8ed;
        }

        .ag-error-title {
          margin: 0;
          color: #1a2821;
          font-size: 21px;
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -0.5px;
        }

        .ag-error-description {
          margin: 10px 0 0;
          color: #718078;
          font-size: 12px;
          line-height: 1.65;
          max-width: 330px;
        }

        .ag-error-actions {
          margin-top: auto;
          display: flex;
          gap: 9px;
          padding-top: 25px;
        }

        .ag-error-button {
          min-height: 38px;
          padding: 0 15px;
          border-radius: 10px;
          border: 1px solid #dce5e0;
          background: white;
          color: #405049;
          font: inherit;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition:
            transform 0.15s ease,
            box-shadow 0.15s ease,
            background 0.15s ease;
        }

        .ag-error-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 14px rgba(20, 50, 38, 0.08);
        }

        .ag-error-button-primary {
          border-color: #134e39;
          background: #134e39;
          color: white;
        }

        .ag-error-button-primary:hover {
          background: #0d3f2e;
        }

        .ag-error-footer {
          text-align: center;
          color: #9aa59f;
          font-size: 11px;
          margin-top: 40px;
        }

        @media (max-width: 950px) {
          .ag-error-grid {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
          }

          .ag-error-card {
            min-height: 350px;
          }
        }

        @media (max-width: 600px) {
          .ag-error-header {
            padding: 0 18px;
          }

          .ag-error-main {
            padding: 35px 16px 50px;
          }

          .ag-error-heading {
            font-size: 34px;
          }

          .ag-error-card {
            padding: 23px;
          }

          .ag-error-actions {
            flex-direction: column;
          }

          .ag-error-button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ag-error-button {
            transition: none;
          }
        }
      `}</style>

      <div className="ag-error-page">
        {/* Header */}
        <header className="ag-error-header">
          <div className="ag-error-header-inner">
            <div className="ag-error-brand">
              <div className="ag-error-logo">A</div>
              <span>Agrove</span>
            </div>

            <div className="ag-error-version">
              FARM MANAGEMENT
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="ag-error-main">
          <div className="ag-error-breadcrumb">
            Agrove
            <span>/</span>
            System
            <span>/</span>
            {error.code}
          </div>

          <section className="ag-error-hero">
            <div className="ag-error-eyebrow">
              Agrove system status
            </div>

            <h1 className="ag-error-heading">
              We couldn't complete that request
            </h1>

            <p className="ag-error-subheading">
              Something interrupted your request. The information below
              explains what happened and what you can do next.
            </p>
          </section>

          {/* Error card */}
          <section className="ag-error-grid">
            <article className={`ag-error-card ${error.accent}`}>
              <div className="ag-error-status-row">
                <div className="ag-error-status">
                  <span className="ag-error-status-dot" />
                  {error.status}
                </div>
              </div>

              <div className="ag-error-code">
                {error.code}
              </div>

              <div className="ag-error-icon-box">
                {getIcon()}
              </div>

              <div className="ag-error-badge">
                {error.badge}
              </div>

              <h2 className="ag-error-title">
                {error.title}
              </h2>

              <p className="ag-error-description">
                {error.description}
              </p>

              <div className="ag-error-actions">
                <button
                  type="button"
                  className="ag-error-button ag-error-button-primary"
                  onClick={handlePrimary}
                >
                  {error.primary}
                </button>

                <button
                  type="button"
                  className="ag-error-button"
                  onClick={handleSecondary}
                >
                  {error.secondary}
                </button>
              </div>
            </article>
          </section>

          <div className="ag-error-footer">
            Agrove · Digital Farm Management & Advisory Portal
          </div>
        </main>
      </div>
    </>
  );
}