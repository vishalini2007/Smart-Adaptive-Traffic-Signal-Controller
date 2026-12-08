import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', icon: '📊', label: 'Dashboard' },
  { path: '/live', icon: '🚦', label: 'Live Traffic' },
  { path: '/signals', icon: '🚥', label: 'Signal Control' },
  { path: '/emergency', icon: '🚨', label: 'Emergency' },
  { path: '/pedestrian', icon: '🚶', label: 'Pedestrian' },
  { path: '/analytics', icon: '📈', label: 'Analytics' },
  { path: '/prediction', icon: '🔮', label: 'Prediction' },
  { path: '/hardware', icon: '🔧', label: 'Hardware' },
];

const bottomItems = [
  { path: '/settings', icon: '⚙️', label: 'Settings' },
];

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h1>SMARTFLOW</h1>
        <span>Adaptive Traffic Controller</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => isActive ? 'active' : ''}
            end={item.path === '/'}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="nav-divider" />

        {bottomItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{
        padding: '12px 14px',
        borderTop: '1px solid var(--border-color)',
        fontSize: '0.65rem',
        color: 'var(--text-muted)',
        lineHeight: 1.5,
      }}>
        <div style={{ fontWeight: 600, marginBottom: 2 }}>HTH-SA-02</div>
        <div>Hackathon Prototype</div>
        <div>v1.0.0</div>
      </div>
    </div>
  );
}
