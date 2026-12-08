import { YELLOW_DURATION, ALL_RED_DURATION, DIRECTIONS } from '../services/trafficAlgorithm';

export default function PhaseTimeline({
  activeDirection,
  phaseState,
  phaseTimer,
  nextDirection,
  phaseHistory,
}) {
  // Build the current phase sequence
  const phases = [
    {
      id: 'current-green',
      name: `${activeDirection} GREEN`,
      duration: phaseState === 'GREEN' ? `${phaseTimer}s remaining` : 'complete',
      status: phaseState === 'GREEN' ? 'active' : 'completed',
    },
    {
      id: 'current-yellow',
      name: `${activeDirection} YELLOW`,
      duration: `${YELLOW_DURATION}s`,
      status: phaseState === 'YELLOW' ? 'active'
        : phaseState === 'GREEN' ? 'upcoming' : 'completed',
    },
    {
      id: 'all-red',
      name: 'ALL RED',
      duration: `${ALL_RED_DURATION}s`,
      status: phaseState === 'ALL_RED' ? 'active'
        : (phaseState === 'GREEN' || phaseState === 'YELLOW') ? 'upcoming' : 'completed',
    },
    {
      id: 'next-green',
      name: `${nextDirection} GREEN`,
      duration: 'calculated on transition',
      status: 'upcoming',
    },
    {
      id: 'next-yellow',
      name: `${nextDirection} YELLOW`,
      duration: `${YELLOW_DURATION}s`,
      status: 'upcoming',
    },
    {
      id: 'next-all-red',
      name: 'ALL RED',
      duration: `${ALL_RED_DURATION}s`,
      status: 'upcoming',
    },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Phase Timeline</span>
        <span className="simulated-label">LIVE</span>
      </div>

      {/* Current phase display */}
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        padding: '12px 16px',
        marginBottom: 14,
        border: '1px solid var(--border-color)',
      }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
          Current Phase
        </div>
        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: phaseState === 'GREEN' ? 'var(--green)' : phaseState === 'YELLOW' ? 'var(--yellow)' : 'var(--red)' }}>
          {activeDirection} {phaseState}
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.6rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>
          {phaseTimer}s
        </div>
      </div>

      {/* Next phase */}
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px',
        marginBottom: 14,
        border: '1px solid var(--border-color)',
      }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 }}>
          Next Phase
        </div>
        <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          {nextDirection} GREEN
        </div>
      </div>

      {/* Timeline */}
      <div className="phase-timeline">
        {phases.map(phase => (
          <div key={phase.id} className={`phase-item ${phase.status}`}>
            <div className="phase-dot" />
            <div className="phase-info">
              <span className="phase-name">{phase.name}</span>
              <span className="phase-duration">{phase.duration}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent phase history */}
      {phaseHistory && phaseHistory.length > 0 && (
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Recent Phases
          </div>
          {phaseHistory.slice(-4).reverse().map((p, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '4px 0',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
            }}>
              <span>{p.direction} GREEN</span>
              <span className="font-mono">{p.greenTime}s ({p.density})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
