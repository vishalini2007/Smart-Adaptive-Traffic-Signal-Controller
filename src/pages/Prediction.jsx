import PredictionCard from '../components/PredictionCard';
import { DIRECTIONS } from '../services/trafficAlgorithm';

export default function Prediction({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      <div className="header-bar">
        <h2 className="header-title">Short-Term Traffic Prediction</h2>
        <div className="header-badges">
          <span className="simulated-label">🔮 TREND ANALYTICS</span>
        </div>
      </div>

      <div className="grid-2-1 section">
        <PredictionCard predictions={c.predictions} />
        <div className="card">
          <div className="card-header">
            <span className="card-title">Algorithm Methodology</span>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
            <strong>Moving Average Trend Projection:</strong><br />
            Calculates rolling average traffic volume over recent intervals and computes linear momentum coefficient to forecast short-term arrival rates without ML model overhead.
          </p>
          <div style={{
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-sm)',
            padding: '12px',
            fontSize: '0.78rem',
            border: '1px solid var(--border-color)',
          }}>
            <div style={{ color: 'var(--green)', fontWeight: 600, marginBottom: 4 }}>Risk Calibration:</div>
            <div style={{ color: 'var(--text-muted)' }}>Low: &le;15 vehicles | Med: 16–25 | High: &gt;25</div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Approach History Log</div>
        <div className="grid-4">
          {DIRECTIONS.map(dir => {
            const road = c.roads[dir];
            const history = road?.history || [];
            return (
              <div key={dir} className="card">
                <div className="card-header">
                  <span className="card-title">{dir} History</span>
                  <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--blue)' }}>{road?.vehicles} now</span>
                </div>
                <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 60, paddingTop: 10 }}>
                  {history.slice(-10).map((val, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        background: 'var(--blue)',
                        height: `${Math.min(100, Math.max(10, (val / 40) * 100))}%`,
                        borderRadius: 2,
                        opacity: 0.4 + (idx / 10) * 0.6,
                      }}
                      title={`${val} vehicles`}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  <span>-10 ticks</span>
                  <span>Now</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
