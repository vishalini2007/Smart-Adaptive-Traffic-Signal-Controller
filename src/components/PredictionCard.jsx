import { DIRECTIONS } from '../services/trafficAlgorithm';

export default function PredictionCard({ predictions }) {
  if (!predictions || Object.keys(predictions).length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <span className="card-title">🔮 Short-Term Prediction</span>
          <span className="simulated-label">SIMULATED</span>
        </div>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px 0', fontSize: '0.82rem' }}>
          Run simulation to generate predictions...
        </div>
      </div>
    );
  }

  const riskColor = (risk) => {
    switch (risk) {
      case 'HIGH': return 'var(--red)';
      case 'MEDIUM': return 'var(--yellow)';
      default: return 'var(--green)';
    }
  };

  const trendIcon = (trend) => {
    switch (trend) {
      case 'INCREASING': return '📈';
      case 'DECREASING': return '📉';
      default: return '➡️';
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">🔮 Short-Term Prediction</span>
        <span className="simulated-label">SIMULATED</span>
      </div>

      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        padding: '8px 12px',
        fontSize: '0.72rem',
        color: 'var(--text-muted)',
        marginBottom: 12,
      }}>
        Simple moving average trend analysis. Not machine learning.
      </div>

      {DIRECTIONS.map(dir => {
        const pred = predictions[dir];
        if (!pred) return null;

        return (
          <div key={dir} className="prediction-row">
            <span className="prediction-dir">{dir}</span>
            <div className="prediction-values">
              <span className="prediction-val">{pred.current}</span>
              <span className="prediction-arrow">→</span>
              <span className="prediction-val" style={{ color: riskColor(pred.risk), fontWeight: 700 }}>
                {pred.predicted}
              </span>
              <span>{trendIcon(pred.trend)}</span>
              <span className={`density-badge ${pred.risk.toLowerCase()}`} style={{ minWidth: 50, textAlign: 'center' }}>
                {pred.risk}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
