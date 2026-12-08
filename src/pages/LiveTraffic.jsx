import { DIRECTIONS } from '../services/trafficAlgorithm';
import TrafficIntersection from '../components/TrafficIntersection';
import TrafficCard from '../components/TrafficCard';
import CongestionAlert from '../components/CongestionAlert';

export default function LiveTraffic({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      <div className="header-bar">
        <h2 className="header-title">Live Traffic</h2>
        <div className="header-badges">
          <span className="badge badge-online">
            <span className="badge-dot" /> LIVE
          </span>
          <span className="simulated-label">⚡ SIMULATION DATA</span>
        </div>
      </div>

      <CongestionAlert alerts={c.congestionAlerts} />

      {/* Starvation alerts */}
      {c.isStarvingAny && (
        <div style={{
          background: 'var(--orange-bg)',
          border: '1px solid rgba(249,115,22,0.3)',
          borderRadius: 'var(--radius)',
          padding: '12px 18px',
          marginBottom: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}>
          <span style={{ fontSize: '1.4rem' }}>⚠</span>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--orange)', fontSize: '0.88rem' }}>
              FAIRNESS PRIORITY ACTIVATED
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {DIRECTIONS.filter(d => c.roads[d]?.waitingTime > 45).map(d => (
                <span key={d}>
                  {d}: {c.roads[d]?.waitingTime}s wait &nbsp;
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="section">
        <TrafficIntersection
          roads={c.roads}
          activeDirection={c.activeDirection}
          phaseState={c.phaseState}
          phaseTimer={c.phaseTimer}
        />
      </div>

      <div className="section">
        <div className="section-title">All Approaches</div>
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
