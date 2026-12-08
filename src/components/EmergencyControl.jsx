import { useState } from 'react';
import { DIRECTIONS } from '../services/trafficAlgorithm';

export default function EmergencyControl({
  activateEmergency,
  deactivateEmergency,
  emergencyActive,
  emergencyDirection,
  emergencyLanes,
  recentlyUsedLane,
  roads,
}) {
  const [selectedLanes, setSelectedLanes] = useState(['NORTH']);

  const toggleLane = (dir) => {
    setSelectedLanes(prev => {
      if (prev.includes(dir)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter(d => d !== dir);
      } else {
        return [...prev, dir];
      }
    });
  };

  const handleActivate = () => {
    activateEmergency(selectedLanes);
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">🚑 Ambulance Sound Sensor (Blue Light)</span>
        {emergencyActive && (
          <span className="badge badge-emergency" style={{ background: 'var(--blue-bg)', color: 'var(--blue)', borderColor: 'rgba(59,130,246,0.3)' }}>
            <span className="badge-dot" /> BLUE SIGNAL ACTIVE
          </span>
        )}
      </div>

      {emergencyActive ? (
        <div className="emergency-banner" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.05))', borderColor: 'rgba(59, 130, 246, 0.4)' }}>
          <div className="emergency-banner-icon">🚑</div>
          <div className="emergency-banner-text">
            <div className="emergency-banner-title" style={{ color: 'var(--blue)' }}>
              🔵 AMBULANCE BLUE SIGNAL ACTIVE
            </div>
            <div className="emergency-banner-detail">
              Active Blue Lane: <strong>{emergencyDirection}</strong> (Other lanes: 🔴 RED)
            </div>
            {emergencyLanes && emergencyLanes.length > 1 && (
              <div style={{ marginTop: 6, fontSize: '0.75rem', color: 'var(--purple)', background: 'var(--bg-surface)', padding: '6px 10px', borderRadius: 6 }}>
                ⚡ <strong>Multi-Ambulance Priority Resolved:</strong><br />
                Ambulance Lanes: {emergencyLanes.join(', ')}<br />
                {roads && emergencyLanes.map(d => `${d} Density: ${roads[d]?.density || 0}`).join(' | ')}<br />
                Winner selected based on highest density (or non-recently used lane tie-breaker).
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 12 }}>
            Simulate sound sensor detection of ambulance siren. Triggers 🟡 3s Yellow transition before opening 🔵 Blue Signal.
          </p>

          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
            Simulated Ambulance Sound Direction(s) (Select 1 or multiple for Edge Cases):
          </div>

          <div className="emg-direction-select">
            {DIRECTIONS.map(dir => {
              const isSelected = selectedLanes.includes(dir);
              const density = roads ? (roads[dir]?.density || 0) : 0;
              return (
                <button
                  key={dir}
                  className={`emg-dir-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => toggleLane(dir)}
                  style={{
                    borderColor: isSelected ? 'var(--blue)' : 'var(--border-light)',
                    background: isSelected ? 'var(--blue-bg)' : 'var(--bg-surface)',
                    color: isSelected ? 'var(--blue)' : 'var(--text-secondary)',
                  }}
                >
                  🚑 {dir} (Density: {density})
                </button>
              );
            })}
          </div>

          <button
            className="btn btn-primary btn-lg w-full"
            onClick={handleActivate}
            style={{
              justifyContent: 'center',
              width: '100%',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              borderColor: 'rgba(59, 130, 246, 0.4)',
            }}
          >
            🔊 SIMULATE SIREN SOUND DETECTED (TRIGGER 🔵 BLUE LIGHT)
          </button>

          {selectedLanes.length > 1 && (
            <div style={{ marginTop: 10, fontSize: '0.72rem', color: 'var(--purple)', background: 'var(--bg-surface)', padding: '8px 10px', borderRadius: 6 }}>
              💡 <strong>Edge Case Test Mode:</strong> Multiple sirens selected! The algorithm will compare vehicle densities and check recently used lane tie-breaker ({recentlyUsedLane || 'None'}) to grant 🔵 Blue signal fairly.
            </div>
          )}
        </>
      )}

      {emergencyActive && (
        <button
          className="btn btn-secondary btn-lg w-full"
          onClick={deactivateEmergency}
          style={{ justifyContent: 'center', width: '100%', marginTop: 12 }}
        >
          ✕ CLEAR AMBULANCE EMERGENCY
        </button>
      )}
    </div>
  );
}
