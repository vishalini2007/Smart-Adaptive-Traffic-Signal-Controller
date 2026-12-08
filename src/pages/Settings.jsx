import { VEHICLE_WEIGHTS } from '../services/trafficAlgorithm';

export default function Settings({ controller }) {
  return (
    <div className="fade-in">
      <div className="header-bar">
        <h2 className="header-title">System Settings & Algorithm Rules</h2>
      </div>

      <div className="grid-2 section">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Vehicle Density Weights</span>
          </div>
          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">🚲 Bicycle / Cycle</span>
            <span className="traffic-card-value font-mono">0.1 density</span>
          </div>
          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">🛵 Motorcycle / Bike</span>
            <span className="traffic-card-value font-mono">0.2 density</span>
          </div>
          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">🛺 Auto Rickshaw</span>
            <span className="traffic-card-value font-mono">0.3 density</span>
          </div>
          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">🚗 Passenger Car</span>
            <span className="traffic-card-value font-mono">0.4 density</span>
          </div>
          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">🚐 Van / Small Load Vehicle</span>
            <span className="traffic-card-value font-mono">0.6 density</span>
          </div>
          <div className="traffic-card-row" style={{ padding: '8px 0' }}>
            <span className="traffic-card-label">🚛 Lorry / Bus / Truck (Heavy)</span>
            <span className="traffic-card-value font-mono text-purple">1.0 density</span>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Timing & Edge Case Rules</span>
          </div>

          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">Signal Lights per Lane</span>
            <span className="traffic-card-value font-mono text-blue">4 Lights (🔴 Red, 🟡 Yellow, 🟢 Green, 🔵 Blue)</span>
          </div>

          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">Yellow Phase Transition</span>
            <span className="traffic-card-value font-mono">3 seconds</span>
          </div>

          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">Max Green Cap (Density &gt; 30)</span>
            <span className="traffic-card-value font-mono text-purple">50 seconds cap</span>
          </div>

          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">Starvation Threshold</span>
            <span className="traffic-card-value font-mono text-orange">&gt; 90 seconds wait (Min 10s Green)</span>
          </div>

          <div className="traffic-card-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span className="traffic-card-label">Pedestrian Req (Density &le; 30)</span>
            <span className="traffic-card-value font-mono">Min 10s Green before clearance</span>
          </div>

          <div className="traffic-card-row" style={{ padding: '8px 0' }}>
            <span className="traffic-card-label">Pedestrian Req (Density &gt; 30)</span>
            <span className="traffic-card-value font-mono text-blue">Min 20s Green before clearance</span>
          </div>
        </div>
      </div>
    </div>
  );
}
