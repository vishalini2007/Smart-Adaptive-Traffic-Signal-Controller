import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#1a2236',
        border: '1px solid #2a3650',
        borderRadius: 8,
        padding: '10px 14px',
        fontSize: '0.78rem',
      }}>
        <p style={{ color: '#8b95a8', marginBottom: 6 }}>{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color, margin: '2px 0' }}>
            {entry.name}: {Math.round(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function PerformanceCharts({ chartHistory }) {
  if (!chartHistory || chartHistory.length < 2) {
    return (
      <div className="chart-container">
        <div className="chart-title">Performance Charts</div>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>
          Start simulation to see live charts...
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Traffic Density Over Time */}
      <div className="chart-container">
        <div className="chart-title">Traffic Density Over Time</div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#5a6478" fontSize={11} />
            <YAxis stroke="#5a6478" fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
            <Area type="monotone" dataKey="north" name="North" stroke="#22c55e" fill="rgba(34,197,94,0.1)" strokeWidth={2} />
            <Area type="monotone" dataKey="south" name="South" stroke="#3b82f6" fill="rgba(59,130,246,0.1)" strokeWidth={2} />
            <Area type="monotone" dataKey="east" name="East" stroke="#eab308" fill="rgba(234,179,8,0.1)" strokeWidth={2} />
            <Area type="monotone" dataKey="west" name="West" stroke="#a855f7" fill="rgba(168,85,247,0.1)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Throughput */}
      <div className="chart-container">
        <div className="chart-title">Throughput (vehicles/min)</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#5a6478" fontSize={11} />
            <YAxis stroke="#5a6478" fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="throughput" name="Throughput" stroke="#22c55e" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Average Wait & Queue */}
      <div className="chart-container">
        <div className="chart-title">Average Wait Time & Queue Length</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#5a6478" fontSize={11} />
            <YAxis stroke="#5a6478" fontSize={11} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '0.75rem' }} />
            <Bar dataKey="avgWait" name="Avg Wait (s)" fill="rgba(234,179,8,0.6)" radius={[2, 2, 0, 0]} />
            <Bar dataKey="queueLength" name="Queue Length" fill="rgba(59,130,246,0.6)" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
