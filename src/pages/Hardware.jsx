import HardwareStatus from '../components/HardwareStatus';

export default function Hardware() {
  return (
    <div className="fade-in">
      <div className="header-bar">
        <h2 className="header-title">Hardware Architecture</h2>
        <div className="header-badges">
          <span className="badge badge-simulation">
            <span className="badge-dot" /> SIMULATION MODE
          </span>
        </div>
      </div>

      <div className="grid-2 section">
        <HardwareStatus />

        <div className="card">
          <div className="card-header">
            <span className="card-title">Integration Pipeline</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ padding: '12px 14px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--blue)', fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>
                1. TCRT5000 IR Sensors
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Detect physical vehicle presence on North, South, East, and West lanes. Digital/analog outputs wired to ESP32 GPIO pins.
              </p>
            </div>

            <div style={{ padding: '12px 14px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>
                2. ESP32 Microcontroller
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Aggregates sensor counts, updates local OLED display & buzzer, and posts telemetry JSON over HTTP/Wi-Fi to backend API.
              </p>
            </div>

            <div style={{ padding: '12px 14px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--purple)', fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>
                3. REST API / WebSocket
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                `src/services/api.js` decouples interface logic. Switching `currentMode` from 'simulation' to 'hardware' binds to real endpoints seamlessly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
