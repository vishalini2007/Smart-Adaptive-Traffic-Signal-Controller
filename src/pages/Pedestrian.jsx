import { DIRECTIONS } from '../services/trafficAlgorithm';
import PedestrianControl from '../components/PedestrianControl';
import TrafficIntersection from '../components/TrafficIntersection';
import TrafficCard from '../components/TrafficCard';

export default function PedestrianPage({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      <div className="header-bar">
        <div>
          <h2 className="header-title">Pedestrian Safety & Control Center</h2>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
            Dedicated Crosswalk Management, Demand Analytics & Safe Phase Transitions
          </div>
        </div>
        <div className="header-badges">
          {c.pedestrianRequest ? (
            <span className="badge badge-simulation" style={{ background: 'var(--blue-bg)', color: 'var(--blue)', borderColor: 'rgba(59,130,246,0.3)' }}>
              <span className="badge-dot" /> 🚶 PEDESTRIAN PHASE ACTIVE
            </span>
          ) : (
            <span className="badge badge-online">
              <span className="badge-dot" /> STANDBY
            </span>
          )}
        </div>
      </div>

      {/* Main Grid: Control Panel + Live Intersection */}
      <div className="grid-2 section">
        <PedestrianControl controller={c} />

        <TrafficIntersection
          roads={c.roads}
          activeDirection={c.activeDirection}
          phaseState={c.phaseState}
          phaseTimer={c.phaseTimer}
        />
      </div>

      {/* Safety & Audit Protocol Rules */}
      <div className="card section">
        <div className="card-header">
          <span className="card-title">Pedestrian Safety Guarantees & Protocol</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, fontSize: '0.82rem' }}>
          <div style={{ padding: '12px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--green)' }}>
            <div style={{ color: 'var(--green)', fontWeight: 700, marginBottom: 4 }}>1. Minimum Safe Green</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              Current green light completes min 10s (or 20s if lane density &gt; 30) before crosswalk clearance begins.
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--yellow)' }}>
            <div style={{ color: 'var(--yellow)', fontWeight: 700, marginBottom: 4 }}>2. Clearance Buffer</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              Enforces 3s Yellow transition + 2s All-Red interval to halt all conflicting vehicles safely.
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--blue)' }}>
            <div style={{ color: 'var(--blue)', fontWeight: 700, marginBottom: 4 }}>3. Walk & Don't Walk</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              Grants 🚶 WALK signal for {c.pedestrianDuration}s, displays 🖐 DON'T WALK, then returns to adaptive control.
            </div>
          </div>
        </div>
      </div>

      {/* Approach Traffic Cards */}
      <div className="section">
        <div className="section-title">Approach Signal & Density Breakdown</div>
        <div className="grid-4">
          {DIRECTIONS.map(dir => (
            <TrafficCard
              key={dir}
              road={c.roads[dir]}
              priority={c.priorities[dir]}
              isActive={dir === c.activeDirection}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
