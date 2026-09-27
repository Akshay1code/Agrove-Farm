import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BadgeCheck,
  Bug,
  Clock,
  ClipboardPen,
  Download,
  Droplet,
  Leaf,
  MapPin,
  Package,
  Pencil,
  Plus,
  Search,
  Sprout,
  Tractor,
  Trash2,
} from 'lucide-react';
import '../styles/records.css';
import { taskService } from '../services/taskService';

const RANGES = ['This Week', 'This Month', 'All Time'];

const METRICS = [
  { label: 'Weekly Irrigation', value: '32,400', unit: 'gal', Icon: Droplet },
  { label: 'Amendments', value: '4.0', unit: 'tons spread', Icon: Leaf },
  { label: 'Acreage Sown', value: '65.8', unit: 'acres', Icon: Package },
  {
    label: 'Compliance Status',
    value: '100% Certified',
    unit: '',
    Icon: BadgeCheck,
    tone: 'green',
  },
];

const FILTERS = ['Irrigation', 'Fertilization', 'Planting', 'Scouting', 'Tillage'];

const ROWS = [
  {
    id: 1,
    Icon: Droplet,
    title: 'Drip Irrigation',
    when: 'Oct 28, 07:30 AM',
    place: 'North Field Sector A',
    tag: 'Active Cycle',
    tone: 'green',
    kind: 'Irrigation',
    note: 'Regular 3-hour morning drip cycle. System operating at 32 PSI.',
  },
  {
    id: 2,
    Icon: Leaf,
    title: 'Organic Compost Application',
    when: 'Oct 27, 03:15 PM',
    place: 'East Orchard & Valley',
    tag: 'Enrichment',
    tone: 'grey',
    kind: 'Fertilization',
    note: 'Applied 4 tons certified organic compost spread evenly over root zones.',
  },
  {
    id: 3,
    Icon: Sprout,
    title: 'Winter Wheat Sowing',
    when: 'Oct 24, 09:00 AM',
    place: 'Plot B - River Ridge',
    tag: 'Planting',
    tone: 'green',
    kind: 'Planting',
    note: 'Certified grain seed sown at 110 lbs/acre depth 1.5 inches.',
  },
  {
    id: 4,
    Icon: Bug,
    title: 'Bio-Pest Scouting & Spray',
    when: 'Oct 19, 11:20 AM',
    place: 'South Terrace',
    tag: 'Targeted',
    tone: 'amber',
    kind: 'Scouting',
    note: 'Spot treatment for early aphid presence along perimeter hedge.',
  },
  {
    id: 5,
    Icon: Tractor,
    title: 'Subsoil Deep Tillage',
    when: 'Oct 12, 08:00 AM',
    place: 'West Boundary',
    tag: 'Mechanical',
    tone: 'grey',
    kind: 'Tillage',
    note: 'Chisel plowed at 14 inch depth to break compaction layer before winter.',
  },
];

export default function Records() {
  const [range, setRange] = useState('This Week');
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState('');
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    taskService.getTasks()
      .then((data) => setActivities((data.result || []).map((task) => ({
        id: task._id,
        Icon: ClipboardPen,
        title: task.title,
        when: new Date(task.createdAt || task.dueDate).toLocaleString(),
        place: 'Farm activity',
        tag: task.status || 'Recorded',
        tone: task.status === 'Completed' ? 'green' : 'grey',
        kind: task.priority || 'Activity',
        note: task.description || 'No additional notes recorded.',
      }))))
      .catch(() => setActivities([]));
  }, []);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activities.filter((row) => {
      const matchesKind = kind === 'all' || row.kind === kind;
      const matchesQuery =
        !q ||
        [row.title, row.place, row.note, row.kind]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesKind && matchesQuery;
    });
  }, [activities, kind, query]);

  return (
    <div className="rec">
      {/* -------------------------------- header ------------------------------ */}
      <header className="rec__head">
        <div>
          <p className="ag-eyebrow">
            <i className="ag-dot" aria-hidden="true" />
            Field Ledger • Farm ID 8402
          </p>
          <h1 className="ag-page-title rec__title">Activity Records</h1>
          <p className="ag-page-sub">
            Centralized operational journal capturing daily field machinery
            deployment, nutrient amendments, irrigation timing, and agronomic
            treatments.
          </p>
        </div>

        <div className="rec__headright">
          <div className="ag-segment">
            {RANGES.map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={range === label}
                onClick={() => setRange(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <button type="button" className="ag-btn ag-btn--primary rec__log">
            <Plus size={17} strokeWidth={2.4} />
            + Log Activity
          </button>
        </div>
      </header>

      {/* ------------------------------- metrics ----------------------------- */}
      <section className="rec__metrics">
        {METRICS.map(({ label, value, unit, Icon, tone }) => (
          <article key={label} className="metric ag-card">
            <span
              className={
                tone === 'green'
                  ? 'ag-icon-tile metric__icon metric__icon--green'
                  : 'ag-icon-tile metric__icon'
              }
            >
              <Icon size={19} strokeWidth={1.9} />
            </span>

            <div className="metric__body">
              <p className="metric__label">{label}</p>
              <p
                className={
                  tone === 'green' ? 'metric__value metric__value--green' : 'metric__value'
                }
              >
                {value} {unit && <em>{unit}</em>}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* ------------------------- search + filter bar ----------------------- */}
      <section className="rec__toolbar ag-card">
        <div className="rec__toolbartop">
          <label className="ag-search rec__search">
            <Search size={17} strokeWidth={2} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by crop, sector, notes, or equipment..."
            />
          </label>

          <div className="rec__toolbarbtns">
            <button type="button" className="ag-btn ag-btn--white rec__tbbtn">
              <ArrowUpDown size={16} strokeWidth={2} />
              Sorted by Newest
            </button>
            <button
              type="button"
              className="ag-btn ag-btn--white rec__tbbtn"
              onClick={() => taskService.exportActivitiesCsv().catch(() => {})}
            >
              <Download size={16} strokeWidth={2} />
              Export Log
            </button>
          </div>
        </div>

        <div className="ag-pills rec__pills">
          <button
            type="button"
            className="ag-pill"
            aria-pressed={kind === 'all'}
            onClick={() => setKind('all')}
          >
            All Activities ({activities.length})
          </button>
          {FILTERS.map((label) => (
            <button
              key={label}
              type="button"
              className="ag-pill"
              aria-pressed={kind === label}
              onClick={() => setKind(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* -------------------------------- table ------------------------------ */}
      <section className="rec__table ag-card">
        <div className="trow trow--head">
          <span>Operation &amp; Schedule</span>
          <span>Location &amp; Sector</span>
          <span>Category / Mode</span>
          <span>Technical Log &amp; Notes</span>
          <span className="trow__actionshead">Actions</span>
        </div>

        {rows.map(({ id, Icon, title, when, place, tag, tone, note }) => (
          <div key={id} className="trow">
            <div className="tcell tcell--op">
              <span className="ag-icon-tile trow__icon">
                <Icon size={18} strokeWidth={1.9} />
              </span>
              <div>
                <h3 className="trow__title">{title}</h3>
                <p className="trow__when">
                  <Clock size={13} strokeWidth={2} />
                  {when}
                </p>
              </div>
            </div>

            <div className="tcell tcell--place">
              <MapPin size={14} strokeWidth={2} />
              {place}
            </div>

            <div className="tcell">
              <span className={`ag-badge ag-badge--${tone}`}>{tag}</span>
            </div>

            <div className="tcell tcell--note">{note}</div>

            <div className="tcell tcell--actions">
              <button type="button" aria-label={`Edit ${title}`}>
                <Pencil size={16} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="tcell__del"
                aria-label={`Delete ${title}`}
              >
                <Trash2 size={16} strokeWidth={1.9} />
              </button>
            </div>
          </div>
        ))}

        {rows.length === 0 && (
          <p className="rec__empty">No field events match the current filters.</p>
        )}

        <footer className="rec__foot">
          <p>
            Showing {rows.length} of {activities.length} total operational field events
          </p>
          <div className="rec__pager">
            <button type="button" disabled>
              Previous
            </button>
            <span>Page 1 of 1</span>
            <button type="button" disabled>
              Next
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
