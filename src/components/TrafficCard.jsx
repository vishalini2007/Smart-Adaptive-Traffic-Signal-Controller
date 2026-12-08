import { STARVATION_THRESHOLD, VEHICLE_WEIGHTS } from '../services/trafficAlgorithm';

export default function TrafficCard({ road, priority, isActive }) {
  if (!road) return null;

  const signalClass = road.signal === 'GREEN' ? 'green-active'
    : road.signal === 'BLUE' ? 'blue-active'
      : road.signal === 'YELLOW' ? 'yellow-active' : 'red-active';

  const signalIcon = road.signal === 'GREEN' ? '🟢'
    : road.signal === 'BLUE' ? '🔵'
      : road.signal === 'YELLOW' ? '🟡' : '🔴';

  const isStarving = road.waitingTime >= STARVATION_THRESHOLD;
  const isHighDensity30 = road.density > 30;

  const v = road.vehiclesObj || { cycle: 0, bike: 0, auto: 0, car: 0, van: 0, heavy: 0 };

  return (
    <div className={`traffic-card ${signalClass}`}>
      <div className="traffic-card-direction">
        {signalIcon} {road.direction}
        {road.signal === 'BLUE' && (
          <span className="badge badge-simulation" style={{ marginLeft: 8, padding: '2px 8px', fontSize: '0.65rem' }}>
            🚑 AMBULANCE
          </span>
        )}
      </div>

      <div className="traffic-card-row">
        <span className="traffic-card-label">Weighted Density</span>
        <span className="traffic-card-value text-blue" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
          {road.density}
        </span>
      </div>

      <div className="traffic-card-row">
        <span className="traffic-card-label">Category</span>
        <span className={`density-badge ${road.densityCategory.toLowerCase()}`}>
          {road.densityCategory}
        </span>
      </div>

      {/* Vehicle breakdown UI */}
      <div style={{
        marginTop: 8,
        padding: '8px',
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-color)',
        fontSize: '0.72rem',
      }}>
        <div style={{ color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Vehicle Composition
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
          <div>🚲 Cycle (0.1): <strong>{v.cycle || 0}</strong></div>
          <div>🛵 Bike (0.2): <strong>{v.bike || 0}</strong></div>
          <div>🛺 Auto (0.3): <strong>{v.auto || 0}</strong></div>
          <div>🚗 Car (0.4): <strong>{v.car || 0}</strong></div>
          <div>🚐 Van (0.6): <strong>{v.van || 0}</strong></div>
          <div>🚛 Heavy (1.0): <strong>{v.heavy || 0}</strong></div>
        </div>
      </div>

      <div className="traffic-card-row" style={{ marginTop: 8 }}>
        <span className="traffic-card-label">Total Vehicles</span>
        <span className="traffic-card-value">{road.vehicles}</span>
      </div>

      <div className="traffic-card-row">
        <span className="traffic-card-label">Waiting Count</span>
        <span className="traffic-card-value">{road.waiting}</span>
      </div>

      <div className="traffic-card-row">
        <span className="traffic-card-label">Waiting Time</span>
        <span className="traffic-card-value" style={{ color: isStarving ? 'var(--orange)' : 'var(--text-primary)' }}>
          {road.waitingTime}s
        </span>
      </div>

      {priority && (
        <div style={{ marginTop: 8, paddingTop: 6, borderTop: '1px solid var(--border-color)' }}>
          <div className="traffic-card-row">
            <span className="traffic-card-label">Priority Score</span>
            <span className="traffic-card-value text-blue" style={{ fontWeight: 700 }}>
              {priority.total}
            </span>
          </div>
          {priority.starvationBonus > 0 && (
            <div className="traffic-card-row">
              <span className="traffic-card-label">Starvation +90s</span>
              <span className="traffic-card-value text-orange">+{priority.starvationBonus}</span>
            </div>
          )}
        </div>
      )}

      {isHighDensity30 && (
        <div className="starvation-alert" style={{ background: 'var(--purple-bg)', borderColor: 'rgba(168,85,247,0.3)', color: 'var(--purple)' }}>
          ⚡ Density &gt; 30 (Max Green Cap 50s)
        </div>
      )}

      {isStarving && (
        <div className="starvation-alert">
          ⚠ FAIRNESS PRIORITY ACTIVATED (&gt;90s Wait)
        </div>
      )}
    </div>
  );
}
