export default function DashboardStats({ adaptiveMetrics, safetyViolations, elapsedTime }) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="stats-row">
      <div className="stat-item">
        <div className="stat-icon">📊</div>
        <div className="stat-value">{adaptiveMetrics.throughput || 0}</div>
        <div className="stat-label">Throughput (veh/min)</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">⏱️</div>
        <div className="stat-value">{adaptiveMetrics.avgWaiting || 0}s</div>
        <div className="stat-label">Avg Waiting Time</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">⏳</div>
        <div className="stat-value">{adaptiveMetrics.maxWaiting || 0}s</div>
        <div className="stat-label">Max Waiting Time</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">🚗</div>
        <div className="stat-value">{adaptiveMetrics.maxQueue || 0}</div>
        <div className="stat-label">Queue Length</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">✅</div>
        <div className="stat-value">{adaptiveMetrics.vehiclesProcessed || 0}</div>
        <div className="stat-label">Vehicles Processed</div>
      </div>
      <div className="stat-item">
        <div className="stat-icon">{safetyViolations === 0 ? '🛡️' : '⚠️'}</div>
        <div className="stat-value" style={{ color: safetyViolations === 0 ? 'var(--green)' : 'var(--red)' }}>
          {safetyViolations}
        </div>
        <div className="stat-label">Safety Violations</div>
      </div>
    </div>
  );
}
