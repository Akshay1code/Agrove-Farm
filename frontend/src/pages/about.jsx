import { NavLink } from 'react-router-dom';
import { ArrowRight, Bell, ClipboardPen, FileCheck2, KeyRound, Leaf, LockKeyhole, MapPinned, NotebookTabs, Send, ShieldCheck, Sprout, UserRoundPlus } from 'lucide-react';
import '../styles/about.css';

const farmerSteps = [
  ['Create your account', 'A guided sign-up with email verification keeps accounts genuine.', UserRoundPlus],
  ['Set up your farm', 'Name your farm, then register every parcel as a field.', MapPinned],
  ['Describe each field', 'Record area, crops, soil type, water source, planting date and stage.', Sprout],
  ['Log what you do', 'Record sowing, irrigation, fertiliser, pesticide and harvest work.', ClipboardPen],
  ['Follow the advisory', 'Get published guidance matched to each field’s crop and soil.', Leaf],
  ['Review and improve', 'Use the dashboard to understand activity, costs and crop records.', NotebookTabs],
];

const adminSteps = [
  ['Author guidance', 'Create advisories by crop and soil with stages, practices and risks.', NotebookTabs],
  ['Publish', 'Only published guidance reaches farmers; draft content stays private.', Send],
  ['Notify', 'Keep guidance current as field conditions and recommendations change.', Bell],
  ['Audit', 'Sensitive actions are recorded for review and accountability.', FileCheck2],
];

const trustCards = [
  ['Secure sessions', 'Short-lived access tokens with a refresh session and automatic sign-out on expiry.', LockKeyhole],
  ['Role-based access', 'Farmers and administrators see only the tools and records they are allowed to use.', ShieldCheck],
  ['Account recovery', 'OTP-verified signup and username recovery help returning users get back in safely.', KeyRound],
  ['Audit trail', 'Sign-ins, activity changes, exports, uploads and advisory edits are logged.', NotebookTabs],
  ['Your data, portable', 'Download field and activity records as CSV whenever you need them.', FileCheck2],
];

function Card({ item, index, className = '' }) { const [title, body, Icon] = item; return <article className={`about-card ${className}`}><span className="about-card__icon"><Icon size={19} /></span><span className="about-card__number">{index + 1}</span><h3>{title}</h3><p>{body}</p></article>; }

export default function About() {
  return <div className="about-page"><header className="about-nav"><NavLink to="/" className="about-brand"><span><Leaf size={17} /></span><strong>Agrove</strong></NavLink><nav><NavLink to="/">Home</NavLink><NavLink to="/about" className="active">About</NavLink></nav><NavLink to="/auth" className="about-signin">Sign in</NavLink></header><main><section className="about-hero"><p className="about-eyebrow">About Agrove</p><h1>One workspace for the<br />whole farm cycle.</h1><p>Agrove brings fields, daily activities, crop advisory and weather together so farmers can keep organised records and act on practical guidance, while administrators keep that guidance accurate and accountable.</p><NavLink to="/auth" state={{ mode: 'signup' }} className="about-cta">Get Started Free <ArrowRight size={17} /></NavLink></section><section className="about-section"><p className="about-eyebrow">The farmer’s workflow</p><h2>From sign-up to better decisions in<br />six steps</h2><div className="about-grid about-grid--three">{farmerSteps.map((item, index) => <Card key={item[0]} item={item} index={index} />)}</div></section><section className="about-section"><p className="about-eyebrow">The administrator’s workflow</p><h2>Guidance that stays accurate and<br />reaches the right farmers</h2><div className="about-grid about-grid--four">{adminSteps.map((item, index) => <Card key={item[0]} item={item} index={index} />)}</div></section><section className="about-section"><p className="about-eyebrow">Trust &amp; security</p><h2>Built to be dependable</h2><div className="about-grid about-grid--two">{trustCards.map((item, index) => <Card key={item[0]} item={item} index={index} className={index === 4 ? 'about-card--short' : ''} />)}</div></section><section className="about-cta-panel"><h2>Ready to organise your farm?</h2><p>Create a free account and add your first field in minutes.</p><NavLink to="/auth" state={{ mode: 'signup' }} className="about-cta">Get Started Free <ArrowRight size={17} /></NavLink></section></main></div>;
}
