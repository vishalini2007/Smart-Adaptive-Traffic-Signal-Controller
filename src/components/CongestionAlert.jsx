export default function CongestionAlert({ alerts }) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
      {alerts.map((alert, i) => (
        <div key={i} className="congestion-alert">
          <div className="congestion-icon">⚠</div>
          <div className="congestion-info">
            <div className="congestion-title">ABNORMAL CONGESTION DETECTED</div>
            <div className="congestion-detail">
              Road: <strong>{alert.direction}</strong> &nbsp;|&nbsp;
              Traffic increase: <strong style={{ color: 'var(--red)' }}>+{alert.increase}%</strong> &nbsp;|&nbsp;
              {alert.previous} → {alert.current} vehicles &nbsp;|&nbsp;
              Status: <strong>ATTENTION REQUIRED</strong>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
