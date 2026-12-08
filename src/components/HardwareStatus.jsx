export default function HardwareStatus() {
  const items = [
    { name: 'ESP32 Microcontroller', status: 'SIMULATION', type: 'simulated' },
    { name: 'North TCRT5000 IR Sensor', status: 'SIMULATED', type: 'simulated' },
    { name: 'South TCRT5000 IR Sensor', status: 'SIMULATED', type: 'simulated' },
    { name: 'East TCRT5000 IR Sensor', status: 'SIMULATED', type: 'simulated' },
    { name: 'West TCRT5000 IR Sensor', status: 'SIMULATED', type: 'simulated' },
    { name: 'OLED Display', status: 'SIMULATED', type: 'simulated' },
    { name: 'Buzzer', status: 'READY', type: 'ready' },
    { name: 'Pedestrian Buttons', status: 'READY', type: 'ready' },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">🔧 Hardware Status</span>
        <span className="badge badge-simulation">
          <span className="badge-dot" />
          SIMULATION MODE
        </span>
      </div>

      <div style={{
        background: 'var(--blue-bg)',
        border: '1px solid rgba(59,130,246,0.2)',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px',
        fontSize: '0.75rem',
        color: 'var(--blue)',
        marginBottom: 14,
      }}>
        ℹ Prototype – Hardware Integration Ready. All sensor data is currently simulated.
      </div>

      {items.map((item, i) => (
        <div key={i} className="hw-item">
          <span className="hw-name">{item.name}</span>
          <span className="hw-status">
            <span className={`hw-dot ${item.type}`} />
            {item.status}
          </span>
        </div>
      ))}

      <div style={{
        marginTop: 14,
        paddingTop: 12,
        borderTop: '1px solid var(--border-color)',
        fontSize: '0.72rem',
        color: 'var(--text-muted)',
        lineHeight: 1.6,
      }}>
        <strong>Connection Architecture:</strong><br />
        TCRT5000 IR Sensors → ESP32 → Wi-Fi → Node.js/Express → React Dashboard
      </div>
    </div>
  );
}
