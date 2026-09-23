import { useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Layers,
  Mail,
  Nfc,
  Phone,
  Radio,
  RotateCw,
  Shield,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import '../styles/profile.css';

export default function Profile() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDualView, setIsDualView] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [isTokenVerified, setIsTokenVerified] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState('');

  const copyToClipboard = (text, fieldName, e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleVerifyToken = () => {
    setIsTokenVerified(true);
    setVerifyMessage(
      'Token Validated: PKI-ECDSA Cryptographic Field Signature confirmed on Mesh Gateway #ES-AND-18001.'
    );
    setTimeout(() => setVerifyMessage(''), 4500);
  };

  const handleCardClick = () => {
    if (!isDualView) {
      setIsFlipped((prev) => !prev);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <div className="dossier-page">
      {/* Verification / Copy Toast Banner */}
      {verifyMessage && (
        <div className="dossier-toast" role="status" aria-live="polite">
          <ShieldCheck size={18} className="dossier-toast__icon" />
          <span>{verifyMessage}</span>
          <button
            type="button"
            className="dossier-toast__close"
            onClick={() => setVerifyMessage('')}
            aria-label="Dismiss message"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Page Header Toolbar */}
      <div className="dossier-header">
        <div className="dossier-header__title-group">
          <div className="dossier-header__icon-box" aria-hidden="true">
            <CreditCard size={22} strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="dossier-header__title">Agronomist Credential Dossier</h1>
            <p className="dossier-header__subtitle">
              Autonomous Agronomic Operator Digital ID &amp; Cryptographic Field Passport
            </p>
          </div>
        </div>

        <div className="dossier-header__actions">
          {/* Controls: Dual View toggle + Verify Token */}
          <div className="dossier-toggle-group">
            <button
              type="button"
              className={`dossier-btn dossier-btn--toggle ${isDualView ? 'dossier-btn--active' : ''}`}
              onClick={() => setIsDualView((prev) => !prev)}
              aria-pressed={isDualView}
              title={isDualView ? 'Switch to single 3D flip card' : 'Display both sides at once'}
            >
              <Layers size={16} strokeWidth={2} />
              <span>Dual View</span>
            </button>
          </div>

          <button
            type="button"
            className={`dossier-btn dossier-btn--verify ${isTokenVerified ? 'dossier-btn--verified' : ''}`}
            onClick={handleVerifyToken}
          >
            <ShieldCheck size={16} strokeWidth={2.2} />
            <span>{isTokenVerified ? 'Token Verified' : 'Verify Token'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Card Container */}
      {!isDualView ? (
        <div className="dossier-flip-wrapper">
          <div className="dossier-flip-hint-bar">
            <span className="dossier-flip-hint">
              <RotateCw size={13} strokeWidth={2.4} className="dossier-flip-hint__spin" />
              <span>Click or tap card to 3D flip ({isFlipped ? 'showing Reverse' : 'showing Front'})</span>
            </span>
            <span className="dossier-flip-kbd-hint">Press Enter / Space to flip</span>
          </div>

          <div
            className="dossier-perspective"
            tabIndex={0}
            role="button"
            aria-label={`Agronomist Credential Card. Currently showing ${isFlipped ? 'Reverse Side' : 'Front Side'}. Click to flip.`}
            onClick={handleCardClick}
            onKeyDown={handleKeyDown}
          >
            <div className={`dossier-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
              {/* Front Face */}
              <div className="dossier-face dossier-face--front">
                <FrontCard onCopy={copyToClipboard} copiedField={copiedField} />
              </div>

              {/* Back Face */}
              <div className="dossier-face dossier-face--back">
                <ReverseCard onCopy={copyToClipboard} copiedField={copiedField} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Dual View Mode: Both cards stacked cleanly as in the reference image */
        <div className="dossier-dual-view">
          <div className="dossier-card-container">
            <div className="dossier-view-badge">
              <CreditCard size={13} />
              <span>Front Side</span>
            </div>
            <FrontCard onCopy={copyToClipboard} copiedField={copiedField} />
          </div>

          <div className="dossier-card-container">
            <div className="dossier-view-badge">
              <RotateCw size={13} />
              <span>Reverse Side</span>
            </div>
            <ReverseCard onCopy={copyToClipboard} copiedField={copiedField} />
          </div>
        </div>
      )}

      {/* Page Footer */}
      <footer className="dossier-footer">
        <div className="dossier-footer__left">
          <strong>Agrove OS</strong> v2.4.0 • Enterprise Agronomy Suite
        </div>
        <div className="dossier-footer__right">
          <span className="dossier-footer__mesh-dot" aria-hidden="true" />
          Connected to Sector Telemetry Mesh
        </div>
      </footer>
    </div>
  );
}

/* ==========================================================================
   FRONT CARD COMPONENT
   ========================================================================== */
function FrontCard({ onCopy, copiedField }) {
  const agId = 'AGRV 8842 9021 7364';

  return (
    <div className="id-card id-card--front">
      {/* Top Header */}
      <div className="id-card__header">
        <div className="id-card__header-left">
          <div className="id-card__seal" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M12 8a3 3 0 0 0-3 3c0 2 3 5 3 5s3-3 3-5a3 3 0 0 0-3-3z" />
            </svg>
          </div>
          <div className="id-card__system-title">
            <div className="id-card__brand-row">
              <span className="id-card__brand-text">AGROVE SMART FARM SYSTEM</span>
              <span className="id-card__sec-badge">SEC-ID 01</span>
            </div>
            <span className="id-card__sub-title">
              AGRONOMIC OPERATOR DIGITAL IDENTITY • DOCUMENTO OFICIAL
            </span>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="id-card__body">
        {/* Left Column: Photo Box */}
        <div className="id-card__photo-col">
          <div className="id-card__photo-box">
            <span className="id-card__photo-live-dot" title="Live Sensor Sync Active" />
            <div className="id-card__photo-silhouette">
              <User size={48} strokeWidth={1.4} />
              <span className="id-card__photo-label">PHOTO ID</span>
            </div>
            <span className="id-card__bio-badge">
              <i className="id-card__bio-dot" aria-hidden="true" />
              BIO-VERIFIED
            </span>
          </div>

          <div className="id-card__cadastre-print">
            <span className="id-card__print-label">CADASTRE ID FINGERPRINT</span>
            <span className="id-card__print-val">ES-AND-18001-VVERDE</span>
          </div>
        </div>

        {/* Right Column: Identity Attributes */}
        <div className="id-card__info-col">
          {/* Full Legal Name */}
          <div className="id-field id-field--name">
            <span className="id-field__label">FULL LEGAL NAME / NOMBRE COMPLETO</span>
            <div className="id-field__val id-field__val--large">
              Dr. Marcus Aurelius Vance{' '}
              <span className="id-field__role">(Agronomist-in-Chief)</span>
            </div>
          </div>

          {/* 2x2 Grid */}
          <div className="id-grid-2x2">
            <div className="id-field">
              <span className="id-field__label">CALL-SIGN / NICKNAME</span>
              <div className="id-field__val id-field__val--callsign">GreenPilot</div>
            </div>

            <div className="id-field">
              <span className="id-field__label">DOB / AGE / GENDER</span>
              <div className="id-field__val">14/05/1982 • 42 Yrs • Male (M)</div>
            </div>

            <div className="id-field">
              <span className="id-field__label">USERNAME HANDLE</span>
              <div className="id-field__val id-field__val--handle">@marcus.vance</div>
            </div>

            <div className="id-field">
              <span className="id-field__label">OPERATIONAL CLEARANCE</span>
              <div className="id-field__val id-field__val--clearance">
                <ShieldCheck size={16} strokeWidth={2.4} />
                <span>Master Cadastre Tier-IV</span>
              </div>
            </div>
          </div>

          {/* Designated Sector Allocation */}
          <div className="id-field">
            <span className="id-field__label">DESIGNATED SECTOR ALLOCATION</span>
            <div className="id-field__val id-field__val--sector">
              Valle Verde Agro-Hub • Sector 4B — Greenhouse Cluster &amp; Center Pivot 04
            </div>
          </div>

          {/* Credential Inset Box */}
          <div className="id-card__cred-box">
            <div className="id-card__cred-left">
              <span className="id-card__cred-label">
                AGROVE GLOBAL OPERATOR CREDENTIAL (AG-ID)
              </span>
              <div className="id-card__cred-number">
                <span>{agId}</span>
                <button
                  type="button"
                  className="id-card__copy-btn"
                  onClick={(e) => onCopy(agId.replace(/\s/g, ''), 'agid', e)}
                  title="Copy AG-ID"
                  aria-label="Copy AG-ID"
                >
                  {copiedField === 'agid' ? (
                    <Check size={14} className="id-card__copy-success" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
            </div>

            <div className="id-card__cred-right">
              <span className="id-card__auth-badge">
                <Shield size={13} strokeWidth={2.4} />
                <span>AuthGuard</span>
              </span>
              <span className="id-card__auth-sub">SHA-256 Validated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Microstrip */}
      <div className="id-card__strip">
        <div className="id-card__microtext">
          AGROVE-IDENTITY-COMP-VALLE-VERDE-CADASTRE-SECTOR-4B-TELEMETRY-NODE-DR-MARCUS-AURELIUS-VANCE-SHA256-ENCRYPTED-NFC-ENABLED-AGROVE-SYSTE
        </div>
        <div className="id-card__validity">
          <span>Issued: <strong>12/01/2024</strong></span>
          <span>Valid Thru: <strong>11/01/2029</strong></span>
        </div>
      </div>
      <div className="id-card__red-dot" aria-hidden="true" />
    </div>
  );
}

/* ==========================================================================
   REVERSE CARD COMPONENT
   ========================================================================== */
function ReverseCard({ onCopy, copiedField }) {
  const shaHash =
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

  return (
    <div className="id-card id-card--back">
      {/* Header Bar */}
      <div className="id-card__header">
        <div className="id-card__header-left">
          <div className="id-card__seal id-card__seal--back" aria-hidden="true">
            <CreditCard size={18} strokeWidth={2.2} />
          </div>
          <div className="id-card__system-title">
            <div className="id-card__brand-row">
              <span className="id-card__brand-text">AGROVE SMART FARM SYSTEM</span>
              <span className="id-card__sec-badge id-card__sec-badge--back">
                REVERSO / BACK
              </span>
            </div>
            <span className="id-card__sub-title">
              CARNET DE IDENTIFICACIÓN AGRÍCOLA OFICIAL • SECTOR &amp; SECURITY DOSSIER
            </span>
          </div>
        </div>

        <div className="id-card__header-right">
          <Nfc size={18} strokeWidth={2.2} className="id-card__nfc-icon" />
          <span className="id-card__nfc-text">ISO/IEC 14443 &amp; 7816-4</span>
        </div>
      </div>

      {/* Main Body */}
      <div className="id-card__body id-card__body--back">
        {/* Left Column: Residence, Gateways, Email */}
        <div className="id-card__back-info-col">
          {/* Cadastre Residence Box */}
          <div className="id-back-block">
            <div className="id-back-block__header">
              <div className="id-back-block__title-row">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#134e39" strokeWidth="2.2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="id-back-block__title">
                  CADASTRE RESIDENCE &amp; OPERATIONAL BASE / DOMICILIO CADASTRAL
                </span>
              </div>
              <span className="id-back-block__tag">SEC-CAD-4B</span>
            </div>

            <p className="id-back-block__address">
              Valle Verde Agro-Hub, Sector 4B, Greenhouse Cluster 12, Camino Real de las Huertas s/n, 18001 Granada, Andalucía, Spain
            </p>

            <div className="id-back-block__sub">
              <span>CADASTRE REF: <strong>18001A004000120000FP</strong></span>
              <span>GEO: <strong>37°10'34.2"N 3°35'58.1"W • Elev. 684m</strong></span>
            </div>
          </div>

          {/* Two Side-by-Side Inset Boxes */}
          <div className="id-back-grid-2">
            <div className="id-back-box">
              <span className="id-back-box__label">
                EMERGENCY DISPATCH / TELEMETRY GATEWAY
              </span>
              <div className="id-back-box__value">
                <Phone size={15} strokeWidth={2.4} className="id-back-box__icon" />
                <span>+34 (91) 492-8812</span>
              </div>
            </div>

            <div className="id-back-box">
              <span className="id-back-box__label">
                RADIO FREQUENCY (VHF / LORAWAN)
              </span>
              <div className="id-back-box__value">
                <Radio size={15} strokeWidth={2.4} className="id-back-box__icon" />
                <span>VHF 156.800 • LoRa 868.10 MHz</span>
              </div>
            </div>
          </div>

          {/* Encrypted Operator Mail */}
          <div className="id-back-mail-row">
            <Mail size={16} strokeWidth={2.2} className="id-back-mail-icon" />
            <span className="id-back-mail-label">OPERATOR ENCRYPTED MAIL:</span>
            <span className="id-back-mail-value">marcus.vance@agrove-farms.io</span>
            <span className="id-back-pgp-badge">PGP SIGNED</span>
          </div>
        </div>

        {/* Right Column: QR Code & Signature */}
        <div className="id-card__back-qr-col">
          <div className="id-card__qr-panel">
            {/* Authentic SVG QR Code with Agrove Leaf Emblem in center */}
            <div className="id-card__qr-code-wrapper">
              <svg
                viewBox="0 0 160 160"
                className="id-card__qr-svg"
                aria-label="PKI-ECDSA cryptographic QR code signature"
              >
                {/* Background */}
                <rect width="160" height="160" fill="#ffffff" rx="8" />

                {/* Outer corners / position patterns */}
                {/* Top-Left Finder */}
                <rect x="14" y="14" width="40" height="40" rx="6" fill="#10251c" />
                <rect x="22" y="22" width="24" height="24" rx="3" fill="#ffffff" />
                <rect x="28" y="28" width="12" height="12" rx="2" fill="#134e39" />

                {/* Top-Right Finder */}
                <rect x="106" y="14" width="40" height="40" rx="6" fill="#10251c" />
                <rect x="114" y="22" width="24" height="24" rx="3" fill="#ffffff" />
                <rect x="120" y="28" width="12" height="12" rx="2" fill="#134e39" />

                {/* Bottom-Left Finder */}
                <rect x="14" y="106" width="40" height="40" rx="6" fill="#10251c" />
                <rect x="22" y="114" width="24" height="24" rx="3" fill="#ffffff" />
                <rect x="28" y="120" width="12" height="12" rx="2" fill="#134e39" />

                {/* Synthetic data dots / modules */}
                <g fill="#10251c">
                  {/* Top center dots */}
                  <rect x="62" y="16" width="7" height="7" rx="1.5" />
                  <rect x="74" y="16" width="7" height="7" rx="1.5" />
                  <rect x="88" y="22" width="7" height="7" rx="1.5" />
                  <rect x="62" y="32" width="7" height="7" rx="1.5" />
                  <rect x="76" y="38" width="7" height="7" rx="1.5" />
                  <rect x="88" y="38" width="7" height="7" rx="1.5" />

                  {/* Left column dots */}
                  <rect x="18" y="62" width="7" height="7" rx="1.5" />
                  <rect x="32" y="62" width="7" height="7" rx="1.5" />
                  <rect x="18" y="76" width="7" height="7" rx="1.5" />
                  <rect x="32" y="88" width="7" height="7" rx="1.5" />
                  <rect x="44" y="76" width="7" height="7" rx="1.5" />

                  {/* Right column dots */}
                  <rect x="106" y="62" width="7" height="7" rx="1.5" />
                  <rect x="120" y="62" width="7" height="7" rx="1.5" />
                  <rect x="134" y="74" width="7" height="7" rx="1.5" />
                  <rect x="106" y="86" width="7" height="7" rx="1.5" />
                  <rect x="126" y="94" width="7" height="7" rx="1.5" />
                  <rect x="138" y="106" width="7" height="7" rx="1.5" />
                  <rect x="114" y="122" width="7" height="7" rx="1.5" />
                  <rect x="126" y="134" width="7" height="7" rx="1.5" />

                  {/* Bottom center dots */}
                  <rect x="62" y="108" width="7" height="7" rx="1.5" />
                  <rect x="76" y="116" width="7" height="7" rx="1.5" />
                  <rect x="88" y="126" width="7" height="7" rx="1.5" />
                  <rect x="62" y="134" width="7" height="7" rx="1.5" />
                  <rect x="76" y="136" width="7" height="7" rx="1.5" />

                  {/* Center quadrant data */}
                  <rect x="52" y="52" width="7" height="7" rx="1.5" />
                  <rect x="98" y="52" width="7" height="7" rx="1.5" />
                  <rect x="52" y="98" width="7" height="7" rx="1.5" />
                  <rect x="98" y="98" width="7" height="7" rx="1.5" />
                </g>

                {/* Center Badge Shield & Leaf */}
                <rect x="64" y="64" width="32" height="32" rx="8" fill="#ffffff" stroke="#134e39" strokeWidth="2.5" />
                <g transform="translate(71, 71)">
                  <path
                    d="M9 2C4.5 2 1.5 6 2 11c.5 4.5 4 6 7 6s6.5-1.5 7-6c.5-5-2.5-9-7-9z"
                    fill="#134e39"
                  />
                  <path
                    d="M9 2v14"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>

            <p className="id-card__qr-caption">
              Scan with Agrove Terminal / AuthGuard to verify PKI-ECDSA signature
            </p>
          </div>

          {/* Authorized Signature Box */}
          <div className="id-card__sig-box">
            <div className="id-card__sig-header">
              <span className="id-card__sig-label">AUTHORIZED SIGNATURE:</span>
              <span className="id-card__sig-sec">SEC-VERIFIED</span>
            </div>
            <div className="id-card__sig-cursive">
              M. Aurelius Vance
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hash Bar */}
      <div className="id-card__strip id-card__strip--hash">
        <div className="id-card__hash-row">
          <span className="id-card__hash-label">SHA-256 HASH:</span>
          <code className="id-card__hash-code">{shaHash}</code>
        </div>
        <button
          type="button"
          className="id-card__copy-btn id-card__copy-btn--hash"
          onClick={(e) => onCopy(shaHash, 'hash', e)}
          title="Copy SHA-256 Hash"
          aria-label="Copy SHA-256 Hash"
        >
          {copiedField === 'hash' ? (
            <Check size={14} className="id-card__copy-success" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      </div>
    </div>
  );
}
