import { DIRECTIONS } from '../services/trafficAlgorithm';

export default function PedestrianControl({ controller }) {
  const c = controller;

  const handleRequestClick = (direction) => {
    c.triggerPedestrianRequest(direction, c.pedestrianCount);
  };

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'HIGH': return 'var(--red)';
      case 'MEDIUM': return 'var(--yellow)';
      default: return 'var(--green)';
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">🚶 Pedestrian Priority System</span>
        {c.pedestrianRequest ? (
          <span className="badge badge-simulation" style={{ background: 'var(--blue-bg)', color: 'var(--blue)' }}>
            <span className="badge-dot" /> REQUEST ACTIVE
          </span>
        ) : (
          <span className="badge badge-online">
            <span className="badge-dot" /> READY
          </span>
        )}
      </div>

      {/* Dedicated PEDESTRIAN STATUS Panel */}
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        padding: '14px',
        border: '1px solid var(--border-color)',
        marginBottom: 16,
      }}>
        <div style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: 1,
          marginBottom: 12,
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: 6,
        }}>
          PEDESTRIAN STATUS
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, textAlign: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Waiting</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.4rem', fontWeight: 700, color: 'var(--blue)' }}>
              {c.pedestrianCount}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Demand</div>
            <div style={{ marginTop: 4 }}>
              <span className="density-badge" style={{
                background: `${getDemandColor(c.pedestrianDemand)}20`,
                color: getDemandColor(c.pedestrianDemand),
                borderColor: getDemandColor(c.pedestrianDemand),
              }}>
                {c.pedestrianDemand}
              </span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Request</div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: c.pedestrianRequest ? 'var(--blue)' : 'var(--text-muted)', marginTop: 4 }}>
              {c.pedestrianRequest ? 'ACTIVE' : 'IDLE'}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: 10 }}>
          <div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Phase Status</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: c.pedestrianWalkStatus === 'WALK' ? 'var(--green)' : c.pedestrianWalkStatus === "DON'T WALK" ? 'var(--red)' : 'var(--yellow)', marginTop: 2 }}>
              {c.pedestrianWalkStatus === 'WALK' ? '🚶 WALK' : c.pedestrianWalkStatus === "DON'T WALK" ? "🖐 DON'T WALK" : c.pedestrianWalkStatus}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Countdown</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {c.pedestrianActive ? `${c.pedestrianCountdown} sec` : '0 sec'}
            </div>
          </div>
        </div>

        {c.pendingRequests > 0 && (
          <div style={{ marginTop: 10, fontSize: '0.72rem', color: 'var(--purple)', textAlign: 'center' }}>
            🔒 Multiple Request Protection: {c.pendingRequests} request(s) safely queued without duplicate timers.
          </div>
        )}
      </div>

      {/* Main Request Action Button */}
      <button
        className="btn btn-primary btn-lg w-full mb-16"
        onClick={() => handleRequestClick(c.activeDirection)}
        style={{
          justifyContent: 'center',
          width: '100%',
          padding: '14px',
          fontSize: '0.95rem',
          background: 'linear-gradient(135deg, #22c55e, #15803d)',
        }}
      >
        🚶 [REQUEST PEDESTRIAN CROSSING]
      </button>

      {/* Configuration Controls */}
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        padding: '12px',
        border: '1px solid var(--border-color)',
        marginBottom: 14,
      }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
          Configure Parameters
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'center' }}>
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
              Waiting Count:
            </label>
            <input
              type="number"
              min="0"
              max="200"
              value={c.pedestrianCount}
              onChange={(e) => c.updatePedestrianCountConfig(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-light)',
                borderRadius: '4px',
                color: 'var(--text-primary)',
                padding: '6px 8px',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.85rem',
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
              Walk Duration:
            </label>
            <select
              value={c.pedestrianDuration}
              onChange={(e) => c.updatePedestrianDurationConfig(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-light)',
                borderRadius: '4px',
                color: 'var(--text-primary)',
                padding: '6px 8px',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.85rem',
              }}
            >
              <option value="10">10 seconds</option>
              <option value="15">15 seconds (Default)</option>
              <option value="20">20 seconds</option>
              <option value="30">30 seconds</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lane-Specific Buttons */}
      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
        Lane-Specific Pedestrian Push Buttons:
      </div>
      <div className="ped-buttons">
        {DIRECTIONS.map(dir => (
          <button
            key={dir}
            className="ped-btn"
            onClick={() => handleRequestClick(dir)}
          >
            <span style={{ fontSize: '1.2rem' }}>🚶</span>
            <span>{dir}</span>
          </button>
        ))}
      </div>

      {/* Safe Transition Flow Diagram */}
      <div style={{
        marginTop: 14,
        paddingTop: 10,
        borderTop: '1px solid var(--border-color)',
        fontSize: '0.68rem',
        color: 'var(--text-muted)',
        lineHeight: 1.5,
      }}>
        <strong>Safety Sequence:</strong><br />
        Current GREEN &rarr; Minimum Safe Green (10s/20s) &rarr; YELLOW (3s) &rarr; ALL RED (2s) &rarr; 🚶 WALK ({c.pedestrianDuration}s) &rarr; 🖐 DON'T WALK &rarr; ALL RED &rarr; Adaptive Control
      </div>
    </div>
  );
}
