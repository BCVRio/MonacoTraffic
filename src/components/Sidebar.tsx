import { Vehicle, VehicleCategory, CATEGORY_META } from '../types';

interface Props {
  vehicles: Vehicle[];
  filters: Record<VehicleCategory, boolean>;
  onToggleFilter: (cat: VehicleCategory) => void;
  selected: Vehicle | null;
  onDeselect: () => void;
}

function categoryCount(vehicles: Vehicle[], cat: VehicleCategory) {
  return vehicles.filter(v => v.category === cat).length;
}

export default function Sidebar({ vehicles, filters, onToggleFilter, selected, onDeselect }: Props) {
  const cats = Object.keys(CATEGORY_META) as VehicleCategory[];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">🏎️</div>
        <div>
          <h1>Monaco GP</h1>
          <p>Weekend Traffic · Live GPS</p>
        </div>
      </div>

      <section className="section">
        <h2>Layers</h2>
        {cats.map(cat => {
          const meta = CATEGORY_META[cat];
          const count = categoryCount(vehicles, cat);
          const active = filters[cat];
          return (
            <button
              key={cat}
              className={`layer-btn ${active ? 'on' : 'off'}`}
              onClick={() => onToggleFilter(cat)}
              style={{ '--accent': meta.accent } as React.CSSProperties}
            >
              <span className="layer-icon">{meta.icon}</span>
              <span className="layer-label">{meta.label}</span>
              <span className="layer-count">{count}</span>
            </button>
          );
        })}
      </section>

      <section className="section">
        <h2>Live Counts</h2>
        <div className="stats-grid">
          {cats.filter(c => filters[c]).map(cat => {
            const meta = CATEGORY_META[cat];
            const count = categoryCount(vehicles, cat);
            return (
              <div key={cat} className="stat-card" style={{ '--accent': meta.accent } as React.CSSProperties}>
                <span className="stat-icon">{meta.icon}</span>
                <span className="stat-num">{count}</span>
                <span className="stat-label">{meta.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2>Circuit Info</h2>
        <div className="info-row"><span>Circuit length</span><span>3.337 km</span></div>
        <div className="info-row"><span>Lap record</span><span>1:10.166</span></div>
        <div className="info-row"><span>Race laps</span><span>78</span></div>
        <div className="info-row"><span>Port Hercule</span><span>Active</span></div>
      </section>

      {selected && (
        <section className="section selected-panel">
          <div className="selected-header">
            <h2>Selected</h2>
            <button className="close-btn" onClick={onDeselect}>✕</button>
          </div>
          <div className="selected-name">{selected.name}</div>
          <div className="info-row">
            <span>Type</span>
            <span style={{ textTransform: 'capitalize' }}>{selected.type.replace('_', ' ')}</span>
          </div>
          <div className="info-row">
            <span>Category</span>
            <span>{CATEGORY_META[selected.category].label}</span>
          </div>
          <div className="info-row">
            <span>Avg speed</span>
            <span>{selected.speed} km/h</span>
          </div>
          <div
            className="color-swatch"
            style={{ background: selected.color }}
          />
        </section>
      )}

      <div className="sidebar-footer">
        <span>🗺 Carto Dark Matter</span>
        <span>© OpenStreetMap</span>
      </div>
    </aside>
  );
}
