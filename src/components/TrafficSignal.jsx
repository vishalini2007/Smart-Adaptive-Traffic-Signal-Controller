export default function TrafficSignal({ signal, timer, direction }) {
  return (
    <div className="traffic-signal-box">
      <div className="signal-housing">
        {/* 🔴 RED */}
        <div
          className={`signal-light red ${signal === 'RED' ? 'active' : ''}`}
          title="RED - STOP"
        />
        {/* 🟡 YELLOW */}
        <div
          className={`signal-light yellow ${signal === 'YELLOW' ? 'active' : ''}`}
          title="YELLOW - CAUTION"
        />
        {/* 🟢 GREEN */}
        <div
          className={`signal-light green ${signal === 'GREEN' ? 'active' : ''}`}
          title="GREEN - GO"
        />
        {/* 🔵 BLUE (AMBULANCE) */}
        <div
          className={`signal-light blue ${signal === 'BLUE' ? 'active' : ''}`}
          title="BLUE - AMBULANCE EMERGENCY PRIORITY"
        />
      </div>
      {timer !== undefined && (signal === 'GREEN' || signal === 'BLUE' || signal === 'YELLOW') && (
        <div className="signal-timer-badge">{timer}s</div>
      )}
    </div>
  );
}
