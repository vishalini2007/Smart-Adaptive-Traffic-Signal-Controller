import PhaseTimeline from '../components/PhaseTimeline';
import PedestrianControl from '../components/PedestrianControl';
import EmergencyControl from '../components/EmergencyControl';
import SimulationControls from '../components/SimulationControls';

export default function SignalControl({ controller }) {
  const c = controller;

  return (
    <div className="fade-in">
      <div className="header-bar">
        <h2 className="header-title">Signal Control (4-Light System)</h2>
        <div className="header-badges">
          <span className={`badge ${c.mode === 'ADAPTIVE' ? 'badge-adaptive' : 'badge-fixed'}`}>
            {c.mode === 'ADAPTIVE' ? '⚡' : '⏱️'} {c.mode} MODE
          </span>
          <span className="badge badge-online">
            <span className="badge-dot" /> ACTIVE
          </span>
        </div>
      </div>

      <div className="safety-check mb-20">
        ✓ SAFETY GUARANTEES: Min Green 10s (20s if &gt;30 density ped req) | Max Green 50s (if density &gt; 30) | 3s Yellow Transition | 2s All-Red
      </div>

      <div className="grid-2 section">
        <PhaseTimeline
          activeDirection={c.activeDirection}
          phaseState={c.phaseState}
          phaseTimer={c.phaseTimer}
          nextDirection={c.nextDirection}
          phaseHistory={c.phaseHistory}
        />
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
      </div>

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
    </div>
  );
}
