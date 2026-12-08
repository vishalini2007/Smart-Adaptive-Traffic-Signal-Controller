import { DIRECTIONS } from '../services/trafficAlgorithm';
import EmergencyControl from '../components/EmergencyControl';
import TrafficIntersection from '../components/TrafficIntersection';
import TrafficCard from '../components/TrafficCard';

export default function Emergency({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      <div className="header-bar">
        <div>
          <h2 className="header-title">Emergency Priority Center</h2>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
            Sound Sensor Siren Detection & 🔵 Blue Signal Ambulance Priority
          </div>
        </div>
        <div className="header-badges">
          {c.emergencyActive ? (
            <span className="badge badge-emergency" style={{ background: 'var(--blue-bg)', color: 'var(--blue)', borderColor: 'rgba(59,130,246,0.3)' }}>
              <span className="badge-dot" /> 🔵 BLUE SIREN ACTIVE
            </span>
          ) : (
            <span className="badge badge-online">
              <span className="badge-dot" /> STANDBY MODE
            </span>
          )}
        </div>
      </div>

      {c.emergencyActive && (
        <div className="emergency-banner mb-16" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.05))', borderColor: 'rgba(59, 130, 246, 0.4)' }}>
          <div className="emergency-banner-icon">🚑</div>
          <div className="emergency-banner-text">
            <div className="emergency-banner-title" style={{ color: 'var(--blue)' }}>
              🔵 AMBULANCE BLUE SIGNAL OVERRIDE ACTIVE
            </div>
            <div className="emergency-banner-detail">
              Active Blue Signal Lane: <strong>{c.emergencyDirection}</strong> &nbsp;|&nbsp; Other approaches: 🔴 RED
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Control Panel + Live 4-Way Intersection */}
      <div className="grid-2 section">
        <EmergencyControl
          activateEmergency={c.activateEmergency}
          deactivateEmergency={c.deactivateEmergency}
          emergencyActive={c.emergencyActive}
          emergencyDirection={c.emergencyDirection}
          emergencyLanes={c.emergencyLanes}
          recentlyUsedLane={c.recentlyUsedLane}
          roads={c.roads}
        />

        <TrafficIntersection
          roads={c.roads}
          activeDirection={c.activeDirection}
          phaseState={c.phaseState}
          phaseTimer={c.phaseTimer}
        />
      </div>

      {/* Approach Traffic Cards */}
      <div className="section">
        <div className="section-title">Approach Signal Status (4-Light System)</div>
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
