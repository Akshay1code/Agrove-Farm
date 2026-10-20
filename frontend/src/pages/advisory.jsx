import { useState, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bug,
  CalendarDays,
  Clock,
  Droplet,
  Gauge,
  GitBranch,
  Layers,
  Leaf,
  Package,
  Radio,
  Ruler,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Sprout,
  Thermometer,
  Tractor,
  TriangleAlert,
} from 'lucide-react';
import '../styles/advisory.css';
import { advisoryService } from '../services/advisoryService';
import { FALLBACK_ADVISORIES } from '../data/curatedAdvisories';

const CROPS = ['Wheat', 'Soybeans', 'Corn', 'Rice'];
const SOILS = ['Loamy Silt', 'Clay Loam', 'Black Soil', 'Sandy Loam', 'Alluvial Soil'];

const CROP_STAGES = [
  'Land Preparation',
  'Sowing/Planting',
  'Germination',
  'Vegetative',
  'Flowering',
  'Fruiting/Grain Filling',
  'Maturity',
  'Harvesting',
];

const ICON_MAP = {
  droplet: Droplet,
  gitbranch: GitBranch,
  thermometer: Thermometer,
  tractor: Tractor,
  layers: Layers,
  radio: Radio,
  sprout: Sprout,
  rulers: Ruler,
  calendar: CalendarDays,
  clock: Clock,
  package: Package,
  leaf: Leaf,
  alert: AlertTriangle,
  gauge: Gauge,
  sparkles: Sparkles,
  bug: Bug,
};

export default function Advisory() {
  const [crop, setCrop] = useState(CROPS[0]);
  const [soil, setSoil] = useState(SOILS[0]);
  const [activeStageName, setActiveStageName] = useState('Vegetative');
  const [advisoryData, setAdvisoryData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load advisory data when crop or soil changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    advisoryService
      .getAdvisory(crop, soil, activeStageName)
      .then((data) => {
        if (!isMounted) return;
        if (data && data.advisory) {
          setAdvisoryData(data.advisory);
        } else {
          fallbackToLocal();
        }
      })
      .catch(() => {
        if (!isMounted) return;
        fallbackToLocal();
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    function fallbackToLocal() {
      // Find matching local advisory
      const matched =
        FALLBACK_ADVISORIES.find(
          (a) =>
            a.cropName.toLowerCase() === crop.toLowerCase() &&
            a.soilType.toLowerCase() === soil.toLowerCase()
        ) ||
        FALLBACK_ADVISORIES.find((a) => a.cropName.toLowerCase() === crop.toLowerCase()) ||
        FALLBACK_ADVISORIES[0];

      setAdvisoryData(matched);
    }

    return () => {
      isMounted = false;
    };
  }, [crop, soil]);

  // Derive current stage
  const currentStage = useMemo(() => {
    if (!advisoryData || !advisoryData.stages || advisoryData.stages.length === 0) {
      return null;
    }
    const found = advisoryData.stages.find(
      (s) => s.stageName.toLowerCase() === activeStageName.toLowerCase()
    );
    return found || advisoryData.stages[0];
  }, [advisoryData, activeStageName]);

  const overview = advisoryData?.overview;
  const soilGuidance = advisoryData?.soilGuidance;
  const risks = advisoryData?.microclimateRisks || [];
  const primaryRisk = risks[0];

  const getMetricIcon = (iconType) => {
    return ICON_MAP[iconType?.toLowerCase()] || Droplet;
  };

  const getActionIcon = (iconType) => {
    return ICON_MAP[iconType?.toLowerCase()] || Tractor;
  };

  return (
    <div className="adv2">
      {/* -------------------------- back link + engine ------------------------ */}
      <div className="adv2__topline">
        <NavLink to="/dashboard" className="adv2__back">
          <ArrowLeft size={18} strokeWidth={2.2} />
          Back to Dashboard
        </NavLink>

        <span className="adv2__engine">
          <i className="ag-dot" aria-hidden="true" />
          Live Agronomy Engine • Active Model v4.2
        </span>
      </div>

      {/* -------------------------------- header ----------------------------- */}
      <header className="adv2__head">
        <div>
          <p className="adv2__eyebrow">Prescriptive Field Intelligence</p>
          <h1 className="ag-page-title">Crop &amp; Soil Advisory</h1>
          <p className="ag-page-sub">
            Agronomic recommendations and microclimate buffers tailored to your exact crop and soil profile.
          </p>
        </div>

        <div className="pheno ag-card">
          <span className="pheno__icon">
            <CalendarDays size={19} strokeWidth={1.9} />
          </span>
          <span className="pheno__text">
            <small>Active Agronomy Phase</small>
            <strong>{currentStage ? currentStage.stageName : 'Active Season'}</strong>
          </span>
        </div>
      </header>

      {/* -------------------------------- filters ---------------------------- */}
      <section className="filters ag-card">
        <div className="filters__group">
          <p className="filters__label">
            <Sprout size={14} strokeWidth={2} />
            Target Crop
          </p>
          <div className="ag-pills">
            {CROPS.map((label) => (
              <button
                key={label}
                type="button"
                className="ag-pill"
                aria-pressed={crop === label}
                onClick={() => setCrop(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <span className="filters__divider" aria-hidden="true" />

        <div className="filters__group">
          <p className="filters__label">
            <TriangleAlert size={14} strokeWidth={2} />
            Soil Profile
          </p>
          <div className="ag-pills">
            {SOILS.map((label) => (
              <button
                key={label}
                type="button"
                className="ag-pill"
                aria-pressed={soil === label}
                onClick={() => setSoil(label)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <span className="filters__active">
          <SlidersHorizontal size={15} strokeWidth={2} />
          Active Filters: <strong>{crop} • {soil}</strong>
        </span>
      </section>

      {/* ---------------------- overview & soil guidance banner ------------------ */}
      {overview && (
        <section className="adv2__overview ag-card">
          <div className="adv2__overview-top">
            <div>
              <h2 className="adv2__overview-title">{overview.title}</h2>
              <p className="stage__body" style={{ marginTop: '4px' }}>
                {overview.summary}
              </p>
            </div>
            <span className="ag-badge ag-badge--green">Curated Field Plan</span>
          </div>

          <div className="adv2__overview-grid">
            <div className="adv2__overview-item">
              <span className="adv2__overview-label">
                <CalendarDays size={13} /> Sowing Window
              </span>
              <p className="adv2__overview-val">{overview.sowingWindow}</p>
            </div>

            <div className="adv2__overview-item">
              <span className="adv2__overview-label">
                <Sparkles size={13} /> Optimal Soil pH
              </span>
              <p className="adv2__overview-val">{overview.optimalPh}</p>
            </div>

            <div className="adv2__overview-item">
              <span className="adv2__overview-label">
                <Thermometer size={13} /> Thermal Limits
              </span>
              <p className="adv2__overview-val">
                {overview.temperatureRange?.optimal || '18°C - 25°C'}
              </p>
            </div>

            <div className="adv2__overview-item">
              <span className="adv2__overview-label">
                <Droplet size={13} /> Water Requirement
              </span>
              <p className="adv2__overview-val">{overview.waterRequirement}</p>
            </div>
          </div>

          {soilGuidance && (
            <div className="adv2__soil-box">
              <div className="adv2__soil-tip">
                <strong>Moisture &amp; Aeration Profile</strong>
                {soilGuidance.moistureRetention} {soilGuidance.aeration}
              </div>
              <div className="adv2__soil-tip">
                <strong>Nutrient Buffer &amp; Drainage</strong>
                {soilGuidance.fertilizerBuffer} {soilGuidance.drainageTip}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ----------------------- stage-by-stage navigation -------------------- */}
      <section className="adv2__stages-card ag-card">
        <p className="adv2__stages-title">
          <GitBranch size={14} /> Stage-by-Stage Agronomic Growth Schedule
        </p>
        <div className="adv2__stages-pills">
          {CROP_STAGES.map((sName) => (
            <button
              key={sName}
              type="button"
              className="adv2__stage-pill"
              aria-pressed={activeStageName === sName}
              onClick={() => setActiveStageName(sName)}
            >
              {sName}
            </button>
          ))}
        </div>
      </section>

      {/* ------------------------------- two-up grid -------------------------- */}
      <section className="adv2__grid">
        {/* --------------------------- crop care column ----------------------- */}
        <div className="col">
          <header className="col__head">
            <span className="col__icon col__icon--green">
              <Sprout size={18} strokeWidth={2} />
            </span>
            <div className="col__titles">
              <p className="col__eyebrow">Phenological Guideline</p>
              <h2 className="col__title">{currentStage ? currentStage.stageName : 'Crop Care'}</h2>
            </div>
            <span className="ag-badge ag-badge--green">Optimal Cadence</span>
          </header>

          {currentStage ? (
            <article className="stage ag-card">
              <div className="stage__tags">
                <span className="ag-badge ag-badge--green">
                  {currentStage.stageName}
                </span>
                {currentStage.phenologyCode && (
                  <span className="stage__code">• {currentStage.phenologyCode}</span>
                )}
              </div>

              <h3 className="stage__title">{currentStage.title}</h3>
              <p className="stage__body">{currentStage.description}</p>

              <figure className="stage__figure">
                <img
                  src={currentStage.imageUrl}
                  alt={currentStage.title}
                  loading="lazy"
                />
                <figcaption>
                  <span className="stage__figleft">
                    <i className="stage__figdot" aria-hidden="true" />
                    {currentStage.imageCaption || `${crop} in ${soil}`}
                  </span>
                  <span>Curated Guide</span>
                </figcaption>
              </figure>

              {/* Metrics */}
              {currentStage.metrics && currentStage.metrics.length > 0 && (
                <div className="stage__metrics">
                  {currentStage.metrics.map((m, idx) => {
                    const MIcon = getMetricIcon(m.iconType);
                    return (
                      <div key={idx} className="smet">
                        <p className="smet__label">
                          <MIcon size={13} strokeWidth={2} />
                          {m.label}
                        </p>
                        <p className="smet__value">
                          {m.value} {m.unit && <em>{m.unit}</em>}
                        </p>
                        <p className="smet__note">{m.note}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Key Agronomic Practices */}
              {currentStage.keyPractices && currentStage.keyPractices.length > 0 && (
                <div className="adv2__practices">
                  <p className="adv2__practices-title">Recommended Field Operations</p>
                  <ul className="adv2__practices-list">
                    {currentStage.keyPractices.map((practice, pIdx) => (
                      <li key={pIdx}>{practice}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pest & Disease Watch */}
              {currentStage.pestDiseaseWatch && currentStage.pestDiseaseWatch.name && (
                <div className="adv2__pest-box">
                  <div className="adv2__pest-head">
                    <Bug size={15} />
                    Pest &amp; Disease Watch: {currentStage.pestDiseaseWatch.name}
                  </div>
                  <p className="adv2__pest-desc">
                    <strong>Symptoms:</strong> {currentStage.pestDiseaseWatch.symptoms}
                  </p>
                  <p className="adv2__pest-prev">
                    <strong>Prevention:</strong> {currentStage.pestDiseaseWatch.prevention}
                  </p>
                </div>
              )}

              <footer className="stage__foot">
                <p className="stage__review">
                  <CheckGlyph />
                  Guidance verified for: <strong>{crop} ({soil})</strong>
                </p>
                <button
                  type="button"
                  className="ag-btn ag-btn--primary stage__btn"
                  onClick={() => alert(`Review cycle recorded for ${crop} - ${activeStageName}.`)}
                >
                  Log Phenology Check
                  <ArrowRight size={16} strokeWidth={2.2} />
                </button>
              </footer>
            </article>
          ) : (
            <article className="stage ag-card">
              <p className="stage__body">Loading agronomic guidance...</p>
            </article>
          )}
        </div>

        {/* ------------------------ microclimate alerts column ----------------- */}
        <div className="col">
          <header className="col__head">
            <span className="col__icon col__icon--amber">
              <Snowflake size={18} strokeWidth={2} />
            </span>
            <div className="col__titles">
              <p className="col__eyebrow col__eyebrow--amber">Atmospheric &amp; Soil Risks</p>
              <h2 className="col__title">Microclimate Alerts</h2>
            </div>
            <span className="ag-badge ag-badge--amber">
              {primaryRisk ? primaryRisk.severity : 'High Watch'}
            </span>
          </header>

          {primaryRisk ? (
            <article className="alerts ag-card">
              <div className="alerts__top">
                <div className="alerts__intro">
                  <p className="alerts__tags">
                    <span className="ag-badge ag-badge--amber">{primaryRisk.riskType} Advisory</span>
                    <span className="alerts__eta">{primaryRisk.expectedWindow || 'Active Window'}</span>
                  </p>
                  <h3 className="alerts__title">{primaryRisk.title}</h3>
                  <p className="alerts__body">{primaryRisk.description}</p>
                </div>

                <div className="temp">
                  <Snowflake size={19} strokeWidth={2} />
                  <p className="temp__value">{primaryRisk.temperatureCondition?.split(' ')[0] || 'Risk'}</p>
                  <p className="temp__label">
                    Condition
                    <br />
                    Threshold
                  </p>
                </div>
              </div>

              {primaryRisk.actions && primaryRisk.actions.length > 0 && (
                <ul className="alerts__list">
                  {primaryRisk.actions.map((action, aIdx) => {
                    const ActIcon = getActionIcon(action.iconType);
                    return (
                      <li key={aIdx} className="arow">
                        <span className="arow__icon">
                          <ActIcon size={16} strokeWidth={1.9} />
                        </span>
                        <div className="arow__body">
                          <div className="arow__top">
                            <h4 className="arow__title">{action.title}</h4>
                            <span className="arow__tag">{action.tag}</span>
                          </div>
                          <p className="arow__note">{action.body}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              <footer className="alerts__foot">
                <button
                  type="button"
                  className="ag-btn ag-btn--white alerts__btn"
                  onClick={() => alert(`Automated irrigation trigger scheduled for ${crop} plot.`)}
                >
                  Configure Automated Soil Protection
                </button>
              </footer>
            </article>
          ) : (
            <article className="alerts ag-card">
              <p className="alerts__body">No critical microclimate threats detected for this profile.</p>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}

function CheckGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="m8.2 12.4 2.5 2.5 5-5.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
