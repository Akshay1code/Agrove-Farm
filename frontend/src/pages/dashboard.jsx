import { NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ClipboardPen,
  IndianRupee,
  Grid3x3,
  Leaf,
  MapPin,
  MapPinPlus,
  Mountain,
  Power,
  Radio,
  Sprout,
  Sunrise,
  SunMedium,
  Sunset,
  MoonStar,
  Waves,
  Wheat,
} from 'lucide-react';
import '../styles/dashboard.css';
import { authService } from '../services/authService';
import { farmService } from '../services/farmService';
import { analyticsService } from '../services/analyticsService';
import { taskService } from '../services/taskService';
import WeatherCard from '../components/WeatherCard';
import { setSelectedFarmId } from '../services/farmContext';
import FarmTabs from '../components/dashboard/FarmTabs';
import { useFarmStore } from '../stores/farmStore';
import { useUnitStore } from '../stores/unitStore';
import { convertValue, findUnit, formatMeasurement, getDefaultUnitCode, getUnitsForCategory } from '../utils/unitConversion';

const KPIS = [
  {
    label: 'Active Land',
    value: '142.5',
    unit: 'Acres',
    Icon: Mountain,
    foot: { text: '100% in rotational cycle', tone: 'check' },
  },
  {
    label: 'Managed Fields',
    value: '6',
    unit: 'Parcels',
    Icon: Grid3x3,
    foot: { text: 'All sectors active & mapped', tone: 'dot' },
  },
  {
    label: 'Active Crops',
    value: '4',
    unit: 'Varieties',
    Icon: Sprout,
    foot: { text: 'Main crop: Winter Wheat', tone: 'leaf' },
  },
];

const ACTIVITIES = [
  {
    Icon: Waves,
    title: 'Drip Irrigation',
    where: 'North Field • Sector 3',
    note: 'Discharged 18.5k liters via low-pressure automated manifold.',
    time: 'Today, 06:30 AM',
  },
  {
    Icon: Leaf,
    title: 'Organic Compost',
    where: 'East Orchard • Plot 1A',
    note: 'Microbe-dense organic topsoil blend applied at 4 tons/hectare.',
    time: 'Yesterday, 04:15 PM',
  },
  {
    Icon: Wheat,
    title: 'Winter Wheat Sowing',
    where: 'Plot B • 32 Acres',
    note: 'Precision seeder calibrator verified: 450 seeds/m² depth depth 3.5cm.',
    time: 'May 12, 11:20 AM',
  },
];

const getGreeting = (hour) => hour < 5 ? { text: 'A quiet night on the farm', Icon: MoonStar, note: 'Everything is ready for tomorrow.' } : hour < 12 ? { text: 'Good morning', Icon: Sunrise, note: 'A fresh start for the farm.' } : hour < 17 ? { text: 'Good afternoon', Icon: SunMedium, note: 'A steady day for thoughtful field work.' } : hour < 21 ? { text: 'Good evening', Icon: Sunset, note: 'Here is how the farm is winding down.' } : { text: 'Good night', Icon: MoonStar, note: 'The fields can rest while you do too.' };

// Keep the dashboard display consistent when fields were saved with mixed units.
// Values already in the selected unit are returned unchanged; all others are
// converted through the unit catalogue's base factor.
function normalizeAreaAnalytics(analyticsData, selectedUnit, groupedUnits) {
  if (!analyticsData) return analyticsData;
  const sourceUnit = analyticsData.unit || analyticsData.unitCode;
  const convertArea = (value) => {
    const converted = !selectedUnit || !sourceUnit || sourceUnit === selectedUnit
      ? Number(value)
      : convertValue(value, sourceUnit, selectedUnit, groupedUnits, 'area');
    return Number(formatMeasurement(converted, 2));
  };
  return {
    ...analyticsData,
    totalArea: convertArea(analyticsData.totalArea),
    cropByArea: (analyticsData.cropByArea || []).map((item) => ({ ...item, area: convertArea(item.area) })),
    unit: selectedUnit,
  };
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [activities, setActivities] = useState([]);
  const [hoveredCrop, setHoveredCrop] = useState(null);
  const [weatherCurrent, setWeatherCurrent] = useState(null);
  const [farms, setFarms] = useState([]);
  const [now, setNow] = useState(() => new Date());
  const [displayAreaUnit, setDisplayAreaUnit] = useState('');
  const [displayMassUnit, setDisplayMassUnit] = useState('');
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);
  const setSelectedFarmIdState = useFarmStore((state) => state.setSelectedFarmId);
  const groupedUnits = useUnitStore((state) => state.grouped);
  const loadUnits = useUnitStore((state) => state.loadUnits);
  const areaUnits = getUnitsForCategory(groupedUnits, 'area');
  const massUnits = getUnitsForCategory(groupedUnits, 'mass');
  const defaultMassCode = getDefaultUnitCode(groupedUnits, 'mass');
  const activeMassCode = displayMassUnit || defaultMassCode;
  const activeMassObj = findUnit(groupedUnits, 'mass', activeMassCode);

  useEffect(() => {
    loadUnits();
    authService.profile().then(setProfile).catch(() => {});
    farmService.listFarms()
      .then((data) => {
        const available = Array.isArray(data) ? data : (data.farms || data.result || []);
        setFarms(available);
        const saved = available.some((farm) => farm._id === selectedFarmId) ? selectedFarmId : available[0]?._id || '';
        setSelectedFarmIdState(saved);
        setSelectedFarmId(saved);
        return saved;
      })
      .then((farmId) => Promise.all([analyticsService.cropByArea(farmId, displayAreaUnit), taskService.getTasks()]))
      .then(([analyticsData, taskData]) => { if (analyticsData?.payload) setAnalytics(analyticsData.payload); setActivities((taskData.result || []).map((item) => ({ ...item, title: item.type, description: item.notes, status: 'Recorded', createdAt: item.date }))); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedFarmId || !farms.length) return;
    setSelectedFarmId(selectedFarmId);
    Promise.all([analyticsService.cropByArea(selectedFarmId, displayAreaUnit), taskService.getTasks()]).then(([analyticsData, taskData]) => { if (analyticsData?.payload) setAnalytics(analyticsData.payload); setActivities((taskData.result || []).map((item) => ({ ...item, title: item.type, description: item.notes, status: 'Recorded', createdAt: item.date }))); }).catch(() => {});
  }, [selectedFarmId, displayAreaUnit]);

  const displayName = profile?.name || profile?.nickname || profile?.username || 'Farmer';
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(timer); }, []);
  const greeting = getGreeting(now.getHours());
  const GreetingIcon = greeting.Icon;
  const selectedFarm = farms.find((farm) => farm._id === selectedFarmId) || farms[0];
  const selectedAreaUnit = displayAreaUnit || analytics?.unit || getDefaultUnitCode(groupedUnits, 'area');
  const displayAnalytics = normalizeAreaAnalytics(analytics, selectedAreaUnit, groupedUnits);
  const cropByArea = displayAnalytics?.cropByArea || [];
  const yieldEntries = activities.filter((item) => Number(item.yieldKg) > 0);
  const totalYieldKg = yieldEntries.reduce((sum, item) => sum + Number(item.yieldKg), 0);
  const totalYield = convertValue(totalYieldKg, 'kg', activeMassCode, groupedUnits, 'mass');
  const averageYield = yieldEntries.length ? totalYield / yieldEntries.length : 0;
  const recentActivities = [...activities].sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)).slice(0, 5);
  const hasFieldData = Number(analytics?.fieldCount || 0) > 0;
  const isFreshAccount = farms.length === 0 && !hasFieldData && activities.length === 0;
  const selectedAreaUnitObj = findUnit(groupedUnits, 'area', selectedAreaUnit);
  const activeAreaUnitLabel = selectedAreaUnitObj?.name || displayAnalytics?.unitName || displayAnalytics?.unit || '—';
  const activeAreaUnitSymbol = selectedAreaUnitObj?.symbol || displayAnalytics?.unitSymbol || displayAnalytics?.unit || '';
  const dashboardKpis = [
    { label: 'Farmland Area', value: displayAnalytics?.totalArea ?? '—', unit: activeAreaUnitLabel, Icon: Mountain, foot: { text: hasFieldData ? 'Total across your registered fields' : 'Add a field to begin', tone: 'check' } },
    { label: 'Managed Fields', value: analytics?.fieldCount ?? '—', unit: 'Parcels', Icon: Grid3x3, foot: { text: hasFieldData ? 'Saved in your farm records' : 'No fields registered yet', tone: 'dot' } },
    { label: 'Active Crops', value: cropByArea.length || '—', unit: 'Varieties', Icon: Sprout, foot: { text: hasFieldData ? 'From your field crop records' : 'Add a field to track crops', tone: 'leaf' } },
    { label: 'Daily Cost', value: analytics?.costAnalytics?.daily ?? '—', unit: '₹', Icon: IndianRupee, foot: { text: 'Recorded today', tone: 'dot' } },
    { label: 'Weekly Cost', value: analytics?.costAnalytics?.weekly ?? '—', unit: '₹', Icon: IndianRupee, foot: { text: 'Recorded this week', tone: 'dot' } },
    { label: 'Monthly Cost', value: analytics?.costAnalytics?.monthly ?? '—', unit: '₹', Icon: IndianRupee, foot: { text: 'Recorded this month', tone: 'dot' } },
  ];
  const chartColors = ['#0f5a43', '#258d68', '#8a5318', '#42d780', '#6b8e23'];

  return (
    <div className="db">
      {/* ------------------------------- greeting ----------------------------- */}
      <section className="db__hero ag-card">
        <div className="db__herocopy">
          <div className="db__meta">
            <span className="db__metachip">
              <MapPin size={13} strokeWidth={2.1} />
              {selectedFarm?.location || 'Add your farm location'}
            </span>
            <span className="db__metasep">•</span>
            <span className="db__metachip db__metachip--plain">
              {weatherCurrent ? `${Math.round(weatherCurrent.temperature)}°C` : 'Weather unavailable'}
            </span>
            <span className="db__metasep">•</span>
            {weatherCurrent && <span className="db__metachip db__metachip--plain">{weatherCurrent.humidity}% humidity</span>}
          </div>

          <h1 className="db__title"><GreetingIcon size={28} strokeWidth={1.8} aria-hidden="true" /> {greeting.text}, {displayName}</h1>
          <p className="db__sub">
            {isFreshAccount
              ? 'Let’s set up your farm first. Once your details are added, this space will turn into a simple view of everything that matters.'
              : `${greeting.note} Your farm activity and field records are summarized below.`}
          </p>
        </div>

      </section>

      {!isFreshAccount && <section className="db__farm-tabs" aria-label="Farm selection">
        <FarmTabs farms={farms} />
      </section>}

      {!isFreshAccount && <div key={`weather-${selectedFarmId}`} className="db__farm-transition"><WeatherCard farmId={selectedFarmId} location={selectedFarm?.location} onCurrent={setWeatherCurrent} /></div>}

      {isFreshAccount && <section className="db__welcome ag-card">
        <div className="db__welcome-art" aria-hidden="true"><Sprout size={34} strokeWidth={1.7} /></div>
        <div className="db__welcome-copy">
          <span className="ag-badge ag-badge--green">Your farm workspace</span>
          <h2>Let’s get your farm ready</h2>
          <p>Add a few details to unlock useful crop, cost, activity, and advisory insights. You can start small and build your records as you go.</p>
          <NavLink to="/setup-farm" className="ag-btn ag-btn--primary">Start with farm details <ArrowRight size={16} /></NavLink>
        </div>
        <div className="db__welcome-steps" aria-label="Getting started steps">
          <div className="db__welcome-step db__welcome-step--active"><span>1</span><div><strong>Add your farm</strong><small>Name and location help keep everything organised.</small></div></div>
          <div className="db__welcome-step"><span>2</span><div><strong>Add your first field</strong><small>Capture area and crop details for better guidance.</small></div></div>
          <div className="db__welcome-step"><span>3</span><div><strong>Record activity</strong><small>Track costs, work, and yield over time.</small></div></div>
        </div>
      </section>}

      {/* --------------------------------- KPIs ------------------------------- */}
      {!isFreshAccount && <section key={`kpis-${selectedFarmId}`} className="db__kpi-groups db__farm-transition">
        {[['Farm Overview', 'Land, fields and crop coverage', dashboardKpis.slice(0, 3)], ['Expense Overview', 'Recorded farm spending', dashboardKpis.slice(3)]].map(([title, subtitle, items]) => <article className="db__kpi-group ag-card" key={title}>
          <header className="db__kpi-group-head"><div><p className="db__kpi-group-title">{title}</p><p className="db__kpi-group-subtitle">{subtitle}</p></div></header>
          <div className="db__kpis">
        {items.map(({ label, value, unit, Icon, foot }) => (
          <article key={label} className="kpi ag-card">
            <header className="kpi__head">
              <p className="kpi__label">{label}</p>
              <span className="ag-icon-tile kpi__icon">
                <Icon size={18} strokeWidth={1.9} />
              </span>
            </header>

            <p className="kpi__value">
              {value} <em>{unit}</em>
            </p>

            <p className={`kpi__foot kpi__foot--${foot.tone}`}>
              {foot.tone === 'check' && <CheckGlyph />}
              {foot.tone === 'dot' && <i className="ag-dot" aria-hidden="true" />}
              {foot.tone === 'leaf' && <Leaf size={13} strokeWidth={2} />}
              {foot.text}
            </p>
          </article>
        ))}
          </div>
        </article>)}
      </section>}

      {/* ---------------------------- middle two-up --------------------------- */}
      {!isFreshAccount && !hasFieldData && <section className="db__empty ag-card"><MapPinPlus size={24} /><div><h2>Create your farm and add field regions to start your analytics</h2><p>Your crop distribution, field totals, and farm insights will appear here after you register your first field.</p></div><NavLink to="/setup-farm" className="ag-btn ag-btn--primary">Start farm setup <ArrowRight size={16} /></NavLink></section>}
      {!isFreshAccount && <section key={`grid-${selectedFarmId}`} className={`db__grid db__farm-transition${hasFieldData ? '' : ' db__grid--empty'}`}>
        {/* crop area distribution */}
        <article className="dist ag-card">
          <header className="panel__head">
            <div>
              <h2 className="panel__title">Crop Area Distribution</h2>
              <p className="panel__sub">
                Allocation across {displayAnalytics?.totalArea ?? 0} cultivated {activeAreaUnitLabel.toLowerCase()}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {areaUnits.length > 0 && (
                <select
                  aria-label="Dashboard area unit"
                  value={selectedAreaUnit}
                  onChange={(e) => setDisplayAreaUnit(e.target.value)}
                  style={{ border: '1px solid var(--ag-border, #d8e2dc)', borderRadius: 8, padding: '4px 8px', font: 'inherit', fontSize: '0.85rem', background: '#fff' }}
                >
                  {areaUnits.map((u) => <option key={u.code} value={u.code}>{u.name}</option>)}
                </select>
              )}
              <NavLink to="/fields" className="panel__link">
                View All Fields
                <ArrowRight size={15} strokeWidth={2.2} />
              </NavLink>
            </div>
          </header>

          <div className="dist__donut-wrap" role="img" aria-label="Crop percentage distribution">
            <div className="dist__donut">
              <svg className="dist__donut-svg" viewBox="0 0 100 100" aria-hidden="true">
                <circle className="dist__donut-track" cx="50" cy="50" r="38" />
                {(() => { let offset = 0; return cropByArea.map(({ name, area, percentage }, index) => { const segment = <circle key={name} className={`dist__donut-segment ${hoveredCrop?.name === name ? 'is-hovered' : ''}`} cx="50" cy="50" r="38" pathLength="100" stroke={chartColors[index % chartColors.length]} strokeDasharray={`${percentage} ${100 - percentage}`} strokeDashoffset={-offset} onMouseEnter={() => setHoveredCrop({ name, area, percentage })} onMouseLeave={() => setHoveredCrop(null)} />; offset += Number(percentage) || 0; return segment; }); })()}
              </svg>
              <div className="dist__donut-center"><span>Cultivated Total</span><strong>{displayAnalytics?.totalArea ?? 0}</strong><small>{activeAreaUnitSymbol.toUpperCase()}</small></div>
              {hoveredCrop && <div className="dist__tooltip"><strong>{hoveredCrop.name}</strong><span>{hoveredCrop.percentage}% of cultivated area</span><small>{hoveredCrop.area} {activeAreaUnitLabel}</small></div>}
            </div>
          </div>

          <div className="dist__legend dist__legend--areas">
            {cropByArea.map(({ name, area }, index) => (
              <div key={name} className="legend legend--area">
                <p className="legend__name">
                  <i style={{ background: chartColors[index % chartColors.length] }} aria-hidden="true" />
                  {name}
                </p>
                <strong className="legend__acres">{area} {activeAreaUnitSymbol || activeAreaUnitLabel}</strong>
              </div>
            ))}
          </div>
        </article>

        {/* recent activities */}
        <article className="recent ag-card">
          <header className="panel__head">
            <div>
                <h2 className="panel__title">Recent Activities</h2>
                <p className="panel__sub">Your five latest field activities</p>
            </div>
            <NavLink to="/activities" className="panel__link">
              View All Activities
              <ArrowRight size={15} strokeWidth={2.2} />
            </NavLink>
          </header>

          <ul className="recent__list">
            {recentActivities.length ? recentActivities.map(({ _id, title, description, createdAt, dueDate, date, farmStage, yieldKg, yieldAmount, yieldUnit, totalExpense, field }, index) => {
              const displayYield = yieldAmount > 0
                ? `${yieldAmount} ${findUnit(groupedUnits, 'mass', yieldUnit)?.symbol || yieldUnit || ''}`
                : (yieldKg > 0 ? `${convertValue(yieldKg, 'kg', activeMassCode, groupedUnits, 'mass').toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${activeMassObj?.symbol || activeMassCode}` : '');
              return (
              <li key={_id || `${title}-${index}`} className="rrow rrow--clickable" role="link" tabIndex="0" onClick={() => navigate('/activities')} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); navigate('/activities'); } }}>
                <span className="ag-icon-tile rrow__icon">
                  <ClipboardPen size={18} strokeWidth={1.9} />
                </span>

                <div className="rrow__body">
                  <div className="rrow__top">
                    <h3 className="rrow__title">{title}</h3>
                    <span className="rrow__time">{new Date(createdAt || dueDate || date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                  </div>
                  <p className="rrow__where">{field?.fieldName || 'Field activity'}{farmStage ? ` · ${farmStage}` : ''}</p>
                  {description && <p className="rrow__note">{description}</p>}
                  {(yieldKg > 0 || totalExpense > 0) && <p className="rrow__metrics">{displayYield ? `Yield: ${displayYield}` : ''}{displayYield && totalExpense > 0 ? ' · ' : ''}{totalExpense > 0 ? `Cost: ₹${totalExpense}` : ''}</p>}
                </div>
              </li>
              );
            }) : (
              <li className="rrow rrow--empty">
                <div className="rrow__body">
                  <h3 className="rrow__title">No activities recorded</h3>
                  <p className="rrow__where">Your latest farm activities will appear here.</p>
                </div>
              </li>
            )}

            {null && <li className="rrow rrow--node">
              <span className="ag-icon-tile rrow__icon">
                <Radio size={18} strokeWidth={1.9} />
              </span>
              <div className="rrow__body">
                <h3 className="rrow__title">Telemetry Station Node #4</h3>
                <p className="rrow__where">Battery 94% • LoRa Mesh Active</p>
              </div>
              <i className="rrow__live" aria-hidden="true" />
            </li>}
          </ul>
        </article>
      </section>}

      {!isFreshAccount && <section className="yield-summary ag-card">
        <header className="panel__head">
          <div><h2 className="panel__title">Yield Summary</h2><p className="panel__sub">Based on recorded harvest and activity entries</p></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {massUnits.length > 0 && (
              <select
                aria-label="Yield display unit"
                value={activeMassCode}
                onChange={(e) => setDisplayMassUnit(e.target.value)}
                style={{ border: '1px solid var(--ag-border, #d8e2dc)', borderRadius: 8, padding: '4px 8px', font: 'inherit', fontSize: '0.85rem', background: '#fff' }}
              >
                {massUnits.map((u) => <option key={u.code} value={u.code}>{u.name} ({u.symbol})</option>)}
              </select>
            )}
            <NavLink to="/activities" className="panel__link">View Activity Log <ArrowRight size={15} strokeWidth={2.2} /></NavLink>
          </div>
        </header>
        <div className="yield-summary__grid">
          <div><span>Total Yield</span><strong>{yieldEntries.length ? `${totalYield.toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${activeMassObj?.symbol || activeMassCode}` : '—'}</strong></div>
          <div><span>Yield Entries</span><strong>{yieldEntries.length || '—'}</strong></div>
          <div><span>Average per Entry</span><strong>{yieldEntries.length ? `${averageYield.toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${activeMassObj?.symbol || activeMassCode}` : '—'}</strong></div>
        </div>
      </section>}

      {/* ------------------------------- advisory ----------------------------- */}
      {!isFreshAccount && <section className="adv ag-card">
        <span className="adv__icon">
          <Power size={20} strokeWidth={2} />
        </span>

        <div className="adv__body">
          <p className="adv__tags">
            <span className="ag-badge ag-badge--amber">Farm Advisory</span>
            <span className="adv__engine">Agronomy Engine</span>
          </p>
          <h2 className="adv__title">
            Review crop and soil guidance for your registered fields
          </h2>
          <p className="adv__note">
            Open the advisory hub to see recommendations matched to your crop and soil records.
          </p>
        </div>

        <NavLink to="/advisory" className="ag-btn ag-btn--primary adv__btn">
          View Advisory
          <ArrowRight size={17} strokeWidth={2.2} />
        </NavLink>
      </section>}
    </div>
  );
}

function CheckGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
