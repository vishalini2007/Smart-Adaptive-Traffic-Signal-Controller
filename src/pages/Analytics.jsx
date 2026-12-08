import PerformanceCharts from '../components/PerformanceCharts';
import ComparisonPanel from '../components/ComparisonPanel';
import DashboardStats from '../components/DashboardStats';

export default function Analytics({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      <div className="header-bar">
        <h2 className="header-title">Performance Analytics</h2>
        <div className="header-badges">
          <span className="simulated-label">📡 SIMULATED DATA</span>
        </div>
      </div>

      <div className="section">
        <DashboardStats
          adaptiveMetrics={c.adaptiveMetrics}
          safetyViolations={c.safetyViolations}
          elapsedTime={c.elapsedTime}
        />
      </div>

      <div className="section">
        <div className="section-title">Baseline vs Adaptive Improvement</div>
        <ComparisonPanel
          fixedMetrics={c.fixedMetrics}
          adaptiveMetrics={c.adaptiveMetrics}
        />
      </div>

      <div className="section">
        <div className="section-title">Historical Trends</div>
        <PerformanceCharts chartHistory={c.chartHistory} />
      </div>
    </div>
  );
}
