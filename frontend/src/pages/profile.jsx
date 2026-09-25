import { useEffect, useState } from 'react';
import { Check, Copy, CreditCard, Layers, Mail, MapPin, Phone, RotateCw, User } from 'lucide-react';
import '../styles/profile.css';
import { authService } from '../services/authService';

export default function Profile() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDualView, setIsDualView] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    authService.profile().then(setProfile).catch(() => setProfile(null));
  }, []);

  const copyToClipboard = (text, fieldName, event) => {
    event.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const toggleCard = () => {
    if (!isDualView) setIsFlipped((value) => !value);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCard();
    }
  };

  return (
    <div className="dossier-page">
      <div className="dossier-header">
        <div className="dossier-header__title-group">
          <div className="dossier-header__icon-box" aria-hidden="true"><CreditCard size={22} /></div>
          <div><h1 className="dossier-header__title">Agrove Profile</h1><p className="dossier-header__subtitle">Your account information from Agrove Farm</p></div>
        </div>
        <button type="button" className={`dossier-btn dossier-btn--toggle ${isDualView ? 'dossier-btn--active' : ''}`} onClick={() => setIsDualView((value) => !value)} aria-pressed={isDualView}><Layers size={16} /> <span>Dual View</span></button>
      </div>

      {!isDualView ? (
        <div className="dossier-flip-wrapper">
          <div className="dossier-flip-hint-bar"><span className="dossier-flip-hint"><RotateCw size={13} /> Click or tap card to flip</span></div>
          <div className="dossier-perspective" tabIndex={0} role="button" onClick={toggleCard} onKeyDown={handleKeyDown} aria-label="Flip profile card">
            <div className={`dossier-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
              <div className="dossier-face dossier-face--front"><FrontCard profile={profile} onCopy={copyToClipboard} copiedField={copiedField} /></div>
              <div className="dossier-face dossier-face--back"><ReverseCard profile={profile} onCopy={copyToClipboard} copiedField={copiedField} /></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="dossier-dual-view">
          <div className="dossier-card-container"><div className="dossier-view-badge"><CreditCard size={13} /> Identity</div><FrontCard profile={profile} onCopy={copyToClipboard} copiedField={copiedField} /></div>
          <div className="dossier-card-container"><div className="dossier-view-badge"><RotateCw size={13} /> Contact</div><ReverseCard profile={profile} onCopy={copyToClipboard} copiedField={copiedField} /></div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  if (!children) return null;
  return <div className="id-field"><span className="id-field__label">{label}</span><div className="id-field__val">{children}</div></div>;
}

function FrontCard({ profile, onCopy, copiedField }) {
  const name = profile?.name || profile?.nickname || profile?.username;
  const accountId = profile?._id ? String(profile._id) : '';
  return (
    <div className="id-card id-card--front">
      <div className="id-card__header"><div className="id-card__header-left"><div className="id-card__seal"><User size={18} /></div><div className="id-card__system-title"><div className="id-card__brand-row"><span className="id-card__brand-text">AGROVE FARM PROFILE</span></div><span className="id-card__sub-title">ACCOUNT INFORMATION</span></div></div></div>
      <div className="id-card__body">
        <div className="id-card__photo-col"><div className="id-card__photo-box"><div className="id-card__photo-silhouette"><User size={48} strokeWidth={1.4} /><span className="id-card__photo-label">NO PHOTO</span></div></div></div>
        <div className="id-card__info-col">
          <Field label="FULL NAME">{name}</Field>
          <div className="id-grid-2x2"><Field label="NICKNAME">{profile?.nickname}</Field><Field label="USERNAME">{profile?.username && `@${profile.username}`}</Field><Field label="AGE">{profile?.age}</Field></div>
          <Field label="FARM LOCATION">{profile?.location}</Field>
          {accountId && <div className="id-card__cred-box"><div className="id-card__cred-left"><span className="id-card__cred-label">ACCOUNT ID</span><div className="id-card__cred-number"><span>{accountId}</span><button type="button" className="id-card__copy-btn" onClick={(event) => onCopy(accountId, 'id', event)} aria-label="Copy account ID">{copiedField === 'id' ? <Check size={14} /> : <Copy size={14} />}</button></div></div></div>}
        </div>
      </div>
    </div>
  );
}

function ReverseCard({ profile, onCopy, copiedField }) {
  return (
    <div className="id-card id-card--back">
      <div className="id-card__header"><div className="id-card__header-left"><div className="id-card__seal"><CreditCard size={18} /></div><div className="id-card__system-title"><div className="id-card__brand-row"><span className="id-card__brand-text">AGROVE FARM PROFILE</span></div><span className="id-card__sub-title">CONTACT INFORMATION</span></div></div></div>
      <div className="id-card__body id-card__body--back"><div className="id-card__back-info-col"><Field label="EMAIL"><span><Mail size={15} /> {profile?.email}</span></Field><Field label="MOBILE NUMBER"><span><Phone size={15} /> {profile?.mobileNo}</span></Field><Field label="FARM LOCATION"><span><MapPin size={15} /> {profile?.location}</span></Field></div></div>
      {profile?.email && <div className="id-card__strip id-card__strip--hash"><span className="id-back-mail-value">{profile.email}</span><button type="button" className="id-card__copy-btn" onClick={(event) => onCopy(profile.email, 'email', event)} aria-label="Copy email">{copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}</button></div>}
    </div>
  );
}
