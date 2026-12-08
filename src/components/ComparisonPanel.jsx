export default function ComparisonPanel({ fixedMetrics, adaptiveMetrics }) {
  const calcImprovement = (fixed, adaptive, lowerIsBetter = false) => {
    if (!fixed || fixed === 0) return { value: 0, positive: false };
    let pct;
    if (lowerIsBetter) {
      pct = ((fixed - adaptive) / fixed) * 100;
    } else {
      pct = ((adaptive - fixed) / fixed) * 100;
    }
    return {
      value: Math.round(pct),
      positive: pct > 0,
    };
  };

  const metrics = [
    {
      label: 'Throughput (veh/min)',
      fixed: fixedMetrics.throughput,
      adaptive: adaptiveMetrics.throughput,
      improvement: calcImprovement(fixedMetrics.throughput, adaptiveMetrics.throughput),
    },
    {
      label: 'Avg Waiting Time (s)',
      fixed: fixedMetrics.avgWaiting,
      adaptive: adaptiveMetrics.avgWaiting,
      improvement: calcImprovement(fixedMetrics.avgWaiting, adaptiveMetrics.avgWaiting, true),
      unit: 's',
    },
    {
      label: 'Max Queue Length',
      fixed: fixedMetrics.maxQueue,
      adaptive: adaptiveMetrics.maxQueue,
      improvement: calcImprovement(fixedMetrics.maxQueue, adaptiveMetrics.maxQueue, true),
    },
    {
      label: 'Vehicles Processed',
      fixed: fixedMetrics.vehiclesProcessed,
      adaptive: adaptiveMetrics.vehiclesProcessed,
      improvement: calcImprovement(fixedMetrics.vehiclesProcessed, adaptiveMetrics.vehiclesProcessed),
    },
  ];

  return (
    <div className="comparison-panel">
      <div className="comparison-header">
        <span className="comparison-title" style={{ color: 'var(--orange)' }}>
          FIXED-TIME BASELINE
        </span>
        <span className="comparison-vs">VS</span>
        <span className="comparison-title" style={{ color: 'var(--green)' }}>
          SMARTFLOW ADAPTIVE
        </span>
      </div>

      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        padding: '8px 12px',
        fontSize: '0.72rem',
        color: 'var(--text-muted)',
        marginBottom: 16,
        textAlign: 'center',
      }}>
        📡 SIMULATED DATA — Prototype demonstration values. Improvements calculated dynamically.
      </div>

      {metrics.map((m, i) => (
        <div key={i} style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto',
          gap: '8px',
          alignItems: 'center',
          padding: '10px 0',
          borderBottom: i < metrics.length - 1 ? '1px solid var(--border-color)' : 'none',
        }}>
          {/* Fixed value */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'var(--orange)',
            }}>
              {m.fixed}{m.unit || ''}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Fixed</div>
          </div>

          {/* Label */}
          <div style={{
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            textAlign: 'center',
            minWidth: 100,
            fontWeight: 600,
          }}>
            {m.label}
          </div>

          {/* Adaptive value */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'var(--green)',
            }}>
              {m.adaptive}{m.unit || ''}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Adaptive</div>
          </div>

          {/* Improvement */}
          <div className={`comparison-improvement ${m.improvement.positive ? 'positive' : 'negative'}`}>
            {m.improvement.positive ? '↑' : '↓'} {Math.abs(m.improvement.value)}%
          </div>
        </div>
      ))}
    </div>
  );
}
