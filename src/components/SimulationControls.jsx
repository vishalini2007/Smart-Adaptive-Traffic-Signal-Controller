import { SCENARIOS } from '../services/simulation';

export default function SimulationControls({
  isRunning,
  mode,
  scenario,
  startSimulation,
  pauseSimulation,
  resetSimulation,
  changeScenario,
  changeMode,
  elapsedTime,
}) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="sim-controls">
      <div className="sim-controls-title">Demo Control Panel</div>

      {/* Timer */}
      <div style={{
        textAlign: 'center',
        marginBottom: 14,
        padding: '10px',
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-color)',
      }}>
        <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>
          Elapsed Time
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {formatTime(elapsedTime)}
        </div>
      </div>

      {/* Play / Pause / Reset */}
      <div className="btn-group" style={{ marginBottom: 14 }}>
        {!isRunning ? (
          <button className="btn btn-primary" onClick={startSimulation} style={{ flex: 1, justifyContent: 'center' }}>
            ▶ START
          </button>
        ) : (
          <button className="btn btn-warning" onClick={pauseSimulation} style={{ flex: 1, justifyContent: 'center' }}>
            ⏸ PAUSE
          </button>
        )}
        <button className="btn btn-secondary" onClick={resetSimulation} style={{ justifyContent: 'center' }}>
          ↻ RESET
        </button>
      </div>

      {/* Scenario */}
      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
        Traffic Scenario
      </div>
      <select
        className="scenario-select"
        value={scenario}
        onChange={(e) => changeScenario(e.target.value)}
      >
        {Object.entries(SCENARIOS).map(([key, cfg]) => (
          <option key={key} value={key}>{cfg.label}</option>
        ))}
      </select>

      {/* Mode */}
      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
        Controller Mode
      </div>
      <div className="btn-group" style={{ marginBottom: 8 }}>
        <button
          className={`btn btn-sm ${mode === 'ADAPTIVE' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => changeMode('ADAPTIVE')}
          style={{ flex: 1, justifyContent: 'center' }}
        >
          ADAPTIVE
        </button>
        <button
          className={`btn btn-sm ${mode === 'FIXED' ? 'btn-warning' : 'btn-outline'}`}
          onClick={() => changeMode('FIXED')}
          style={{ flex: 1, justifyContent: 'center' }}
        >
          FIXED
        </button>
      </div>

      <div className="simulated-label" style={{ marginTop: 10 }}>
        📡 SIMULATED DATA
      </div>
    </div>
  );
}
