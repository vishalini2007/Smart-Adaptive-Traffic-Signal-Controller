import TrafficSignal from './TrafficSignal';

function getVehicleCompositionIcons(vehiclesObj) {
  if (!vehiclesObj) return ['🚗'];
  const icons = [];
  if (vehiclesObj.cycle > 0) icons.push('🚲');
  if (vehiclesObj.bike > 0) icons.push('🛵');
  if (vehiclesObj.auto > 0) icons.push('🛺');
  if (vehiclesObj.car > 0) icons.push('🚗');
  if (vehiclesObj.van > 0) icons.push('🚐');
  if (vehiclesObj.heavy > 0) icons.push('🚛');
  return icons.length > 0 ? icons : ['🚗'];
}

export default function TrafficIntersection({
  roads,
  activeDirection,
  phaseState,
  phaseTimer,
}) {
  if (!roads) return null;

  const getSignal = (dir) => roads[dir]?.signal || 'RED';
  const getTimer = (dir) => (dir === activeDirection && (roads[dir]?.signal === 'GREEN' || roads[dir]?.signal === 'BLUE' || roads[dir]?.signal === 'YELLOW')) ? phaseTimer : undefined;
  const getDensity = (dir) => roads[dir]?.density || 0;
  const getDensityCat = (dir) => roads[dir]?.densityCategory || 'LOW';
  const getVehiclesObj = (dir) => roads[dir]?.vehiclesObj;

  return (
    <div className="intersection-container">
      <div className="card-header mb-12">
        <span className="card-title">Live 4-Way Intersection View (4-Light System)</span>
        <span className="simulated-label">⚡ LIVE ADAPTIVE MATRIX</span>
      </div>

      <div className="intersection-viewport">
        {/* Asphalt Roads */}
        <div className="road-v" />
        <div className="road-h" />
        <div className="intersection-center-box" />

        {/* Crosswalk Zebra Stripes */}
        <div className="crosswalk crosswalk-north" />
        <div className="crosswalk crosswalk-south" />
        <div className="crosswalk crosswalk-east" />
        <div className="crosswalk crosswalk-west" />

        {/* 🚦 TRAFFIC SIGNALS MOUNTED AT STOP LINES (NO OVERLAPPING!) */}
        <div className="signal-mount signal-mount-north">
          <div className="signal-mount-label">N</div>
          <TrafficSignal signal={getSignal('NORTH')} timer={getTimer('NORTH')} direction="NORTH" />
        </div>

        <div className="signal-mount signal-mount-south">
          <div className="signal-mount-label">S</div>
          <TrafficSignal signal={getSignal('SOUTH')} timer={getTimer('SOUTH')} direction="SOUTH" />
        </div>

        <div className="signal-mount signal-mount-west">
          <div className="signal-mount-label">W</div>
          <TrafficSignal signal={getSignal('WEST')} timer={getTimer('WEST')} direction="WEST" />
        </div>

        <div className="signal-mount signal-mount-east">
          <div className="signal-mount-label">E</div>
          <TrafficSignal signal={getSignal('EAST')} timer={getTimer('EAST')} direction="EAST" />
        </div>

        {/* 🚗 APPROACH PANELS (Vehicle Icons & Density Badges) */}
        {/* NORTH APPROACH */}
        <div className="approach-panel approach-north">
          <span className="approach-name">NORTH</span>
          <div className="approach-vehicles">
            {getVehicleCompositionIcons(getVehiclesObj('NORTH')).map((icon, i) => (
              <span key={i} className="vehicle-icon">{icon}</span>
            ))}
          </div>
          <div className="approach-meta">
            <span>Density: <strong>{getDensity('NORTH')}</strong></span>
            <span className={`density-badge ${getDensityCat('NORTH').toLowerCase()}`}>
              {getDensityCat('NORTH')}
            </span>
          </div>
        </div>

        {/* SOUTH APPROACH */}
        <div className="approach-panel approach-south">
          <div className="approach-meta">
            <span className={`density-badge ${getDensityCat('SOUTH').toLowerCase()}`}>
              {getDensityCat('SOUTH')}
            </span>
            <span>Density: <strong>{getDensity('SOUTH')}</strong></span>
          </div>
          <div className="approach-vehicles">
            {getVehicleCompositionIcons(getVehiclesObj('SOUTH')).map((icon, i) => (
              <span key={i} className="vehicle-icon">{icon}</span>
            ))}
          </div>
          <span className="approach-name">SOUTH</span>
        </div>

        {/* WEST APPROACH */}
        <div className="approach-panel approach-west">
          <span className="approach-name">WEST</span>
          <div className="approach-vehicles">
            {getVehicleCompositionIcons(getVehiclesObj('WEST')).map((icon, i) => (
              <span key={i} className="vehicle-icon">{icon}</span>
            ))}
          </div>
          <div className="approach-meta">
            <span>Density: <strong>{getDensity('WEST')}</strong></span>
            <span className={`density-badge ${getDensityCat('WEST').toLowerCase()}`}>
              {getDensityCat('WEST')}
            </span>
          </div>
        </div>

        {/* EAST APPROACH */}
        <div className="approach-panel approach-east">
          <span className="approach-name">EAST</span>
          <div className="approach-vehicles">
            {getVehicleCompositionIcons(getVehiclesObj('EAST')).map((icon, i) => (
              <span key={i} className="vehicle-icon">{icon}</span>
            ))}
          </div>
          <div className="approach-meta">
            <span>Density: <strong>{getDensity('EAST')}</strong></span>
            <span className={`density-badge ${getDensityCat('EAST').toLowerCase()}`}>
              {getDensityCat('EAST')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
