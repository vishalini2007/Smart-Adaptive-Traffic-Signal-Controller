import { DIRECTIONS, STARVATION_THRESHOLD } from '../services/trafficAlgorithm';
import TrafficIntersection from '../components/TrafficIntersection';
import TrafficCard from '../components/TrafficCard';
import DashboardStats from '../components/DashboardStats';
import PhaseTimeline from '../components/PhaseTimeline';
import SimulationControls from '../components/SimulationControls';
import ComparisonPanel from '../components/ComparisonPanel';
import PedestrianControl from '../components/PedestrianControl';
import EmergencyControl from '../components/EmergencyControl';
import CongestionAlert from '../components/CongestionAlert';

export default function Dashboard({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="header-bar">
        <div>
          <h2 className="header-title">SMARTFLOW Dashboard</h2>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
            4-Light Signal System (Red, Yellow, Green, Blue) & Weighted Density Traffic Controller
          </div>
        </div>
        <div className="header-badges">
          <span className="badge badge-online">
            <span className="badge-dot" /> SYSTEM ONLINE
          </span>
          <span className={`badge ${c.mode === 'ADAPTIVE' ? 'badge-adaptive' : 'badge-fixed'}`}>
            {c.mode === 'ADAPTIVE' ? '⚡' : '⏱️'} {c.mode}
          </span>
          <span className="badge badge-simulation">
            <span className="badge-dot" /> SIMULATION
          </span>
          {c.emergencyActive && (
            <span className="badge badge-emergency" style={{ background: 'var(--blue-bg)', color: 'var(--blue)' }}>
              <span className="badge-dot" /> 🔵 BLUE SIREN
            </span>
          )}
        </div>
      </div>

      {/* Ambulance Blue Signal Active Banner */}
      {c.emergencyActive && (
        <div className="emergency-banner" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.05))', borderColor: 'rgba(59, 130, 246, 0.4)' }}>
          <div className="emergency-banner-icon">🚑</div>
          <div className="emergency-banner-text">
            <div className="emergency-banner-title" style={{ color: 'var(--blue)' }}>
              🔵 AMBULANCE SIREN DETECTED — BLUE SIGNAL PRIORITY ACTIVE
            </div>
            <div className="emergency-banner-detail">
              Active Blue Signal Lane: <strong>{c.emergencyDirection}</strong> &nbsp;|&nbsp; All other approaches: 🔴 RED
            </div>
          </div>
        </div>
      )}

      {/* Pedestrian Crossing Banner */}
      {c.pedestrianActive && c.phaseState === 'PEDESTRIAN' && (
        <div className="pedestrian-banner">
          <div className="pedestrian-banner-icon">🚶</div>
          <div className="pedestrian-banner-text">
            <div className="pedestrian-banner-title">PEDESTRIAN CROSSING ALLOWED</div>
            <div className="pedestrian-banner-detail">{c.pedestrianDirection} Crosswalk Active</div>
          </div>
          <div className="pedestrian-countdown">{c.pedestrianCountdown}s</div>
        </div>
      )}

      {/* Congestion Alert */}
      <CongestionAlert alerts={c.congestionAlerts} />

      {/* Edge Case Banners: >90s Starvation & >30 Density Cap */}
      {c.isStarvingAny && (
        <div className="starvation-alert mb-16" style={{ padding: '10px 16px', fontSize: '0.82rem' }}>
          ⚠ <strong>FAIRNESS PRIORITY ACTIVATED:</strong> One or more approaches have been starved due to low density for &gt; 90 seconds! Prioritizing starved lane for minimum 10s green.
        </div>
      )}

      {c.isAnyDensityOver30 && (
        <div style={{
          background: 'var(--purple-bg)',
          border: '1px solid rgba(168,85,247,0.3)',
          borderRadius: 'var(--radius-sm)',
          padding: '10px 16px',
          color: 'var(--purple)',
          fontSize: '0.82rem',
          fontWeight: 600,
          marginBottom: 16,
        }}>
          ⚡ <strong>EDGE CASE ACTIVE (Density &gt; 30):</strong> Maximum green light limit is capped at 50 seconds. Pedestrian request requires minimum 20s green before clearance.
        </div>
      )}

      {/* Safety guarantee */}
      <div className="safety-check mb-16">
        ✓ SAFETY GUARANTEE: Min Green 10s (20s if &gt;30 density ped request) | Max Green 50s/60s | Yellow 3s | All-Red 2s
      </div>

      {/* Stats row */}
      <div className="section">
        <DashboardStats
          adaptiveMetrics={c.adaptiveMetrics}
          safetyViolations={c.safetyViolations}
          elapsedTime={c.elapsedTime}
        />
      </div>

      {/* Main layout: Intersection + Controls */}
      <div className="grid-2-1 section">
        <TrafficIntersection
          roads={c.roads}
          activeDirection={c.activeDirection}
          phaseState={c.phaseState}
          phaseTimer={c.phaseTimer}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <SimulationControls
            isRunning={c.isRunning}
            mode={c.mode}
            scenario={c.scenario}
            startSimulation={c.startSimulation}
            pauseSimulation={c.pauseSimulation}
            resetSimulation={c.resetSimulation}
            changeScenario={c.changeScenario}
            changeMode={c.changeMode}
            elapsedTime={c.elapsedTime}
          />
          <PhaseTimeline
            activeDirection={c.activeDirection}
            phaseState={c.phaseState}
            phaseTimer={c.phaseTimer}
            nextDirection={c.nextDirection}
            phaseHistory={c.phaseHistory}
          />
        </div>
      </div>

      {/* Traffic cards with vehicle composition breakdown */}
      <div className="section">
        <div className="section-title">Approach Density & Vehicle Composition</div>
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

      {/* Controls row: Pedestrian & Sound Sensor Ambulance Controls */}
      <div className="grid-2 section">
        <PedestrianControl controller={c} />
        <EmergencyControl
          activateEmergency={c.activateEmergency}
          deactivateEmergency={c.deactivateEmergency}
          emergencyActive={c.emergencyActive}
          emergencyDirection={c.emergencyDirection}
          emergencyLanes={c.emergencyLanes}
          recentlyUsedLane={c.recentlyUsedLane}
          roads={c.roads}
        />
      </div>

      {/* Comparison */}
      <div className="section">
        <div className="section-title">Fixed vs Adaptive Comparison</div>
        <ComparisonPanel
          fixedMetrics={c.fixedMetrics}
          adaptiveMetrics={c.adaptiveMetrics}
        />
      </div>
    </div>
  );
}
