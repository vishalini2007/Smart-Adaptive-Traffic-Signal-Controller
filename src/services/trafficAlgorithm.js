// ============================================================
// SMARTFLOW – Enhanced Traffic Algorithm Engine
// 4-Light Signal (Red, Yellow, Green, Blue) & Multi-Vehicle Density
// ============================================================

export const DIRECTIONS = ['NORTH', 'SOUTH', 'EAST', 'WEST'];

// Vehicle density weights
export const VEHICLE_WEIGHTS = {
  cycle: 0.1,
  bike: 0.2,
  auto: 0.3,
  car: 0.4,
  van: 0.6,
  heavy: 1.0, // Lorry, Bus, Truck
};

// Timing constants
export const MIN_GREEN_NORMAL = 10;
export const MIN_GREEN_HIGH_DENSITY_PED = 20; // When density > 30 and ped requested
export const DEFAULT_MAX_GREEN = 60;
export const HIGH_DENSITY_MAX_GREEN = 50; // Cap at 50s when density > 30
export const YELLOW_DURATION = 3; // 3 seconds yellow transition
export const ALL_RED_DURATION = 2;
export const DEFAULT_PEDESTRIAN_DURATION = 15; // Default 15s pedestrian countdown

// Starvation threshold
export const STARVATION_THRESHOLD = 90; // 90 seconds starvation

// Calculate Pedestrian Demand Level based on waiting count
export function calculatePedestrianDemand(count) {
  if (count >= 25) return 'HIGH';
  if (count >= 10) return 'MEDIUM';
  return 'LOW';
}

// Total vehicle density for a lane
export function calculateLaneDensity(vehiclesObj) {
  if (!vehiclesObj) return 0;
  const density = (
    (vehiclesObj.cycle || 0) * VEHICLE_WEIGHTS.cycle +
    (vehiclesObj.bike || 0) * VEHICLE_WEIGHTS.bike +
    (vehiclesObj.auto || 0) * VEHICLE_WEIGHTS.auto +
    (vehiclesObj.car || 0) * VEHICLE_WEIGHTS.car +
    (vehiclesObj.van || 0) * VEHICLE_WEIGHTS.van +
    (vehiclesObj.heavy || 0) * VEHICLE_WEIGHTS.heavy
  );
  return Math.round(density * 10) / 10;
}

// Alias for backward compatibility
export function calculateDensity(densityOrCount) {
  if (typeof densityOrCount === 'object') {
    return calculateLaneDensity(densityOrCount);
  }
  if (densityOrCount <= 10) return 'LOW';
  if (densityOrCount <= 25) return 'MEDIUM';
  return 'HIGH';
}

export function calculateDensityScore(densityCat) {
  switch (densityCat) {
    case 'LOW': return 20;
    case 'MEDIUM': return 50;
    case 'HIGH': return 80;
    default: return 20;
  }
}

export function calculateWaitingScore(waitingTime) {
  return Math.min(50, Math.floor(waitingTime * 0.5));
}

// Total count of physical vehicles
export function calculateTotalVehicles(vehiclesObj) {
  if (!vehiclesObj) return 0;
  return (
    (vehiclesObj.cycle || 0) +
    (vehiclesObj.bike || 0) +
    (vehiclesObj.auto || 0) +
    (vehiclesObj.car || 0) +
    (vehiclesObj.van || 0) +
    (vehiclesObj.heavy || 0)
  );
}

// Categorize density
export function getDensityCategory(density) {
  if (density <= 10) return 'LOW';
  if (density <= 25) return 'MEDIUM';
  return 'HIGH';
}

// Calculate green duration based on density & high density cap
export function calculateGreenTime(density, anyLaneOver30 = false, isStarvation = false) {
  if (isStarvation) {
    return 10; // Minimum green light 10s for starved lane
  }

  let duration = 15;
  if (density > 25) {
    duration = 40;
  } else if (density > 10) {
    duration = 25;
  }

  if (density > 30) {
    duration = Math.min(HIGH_DENSITY_MAX_GREEN, duration + 10);
  }

  if (anyLaneOver30) {
    duration = Math.min(HIGH_DENSITY_MAX_GREEN, duration);
  }

  return Math.max(MIN_GREEN_NORMAL, Math.min(anyLaneOver30 ? HIGH_DENSITY_MAX_GREEN : DEFAULT_MAX_GREEN, duration));
}

// Priority Calculation
export function calculatePriority(road, isEmergency = false) {
  const density = road.density || 0;
  const waitingTime = road.waitingTime || 0;

  let densityScore = density * 3;
  let waitingScore = Math.min(50, Math.floor(waitingTime * 0.5));
  let starvationBonus = 0;

  if (waitingTime >= STARVATION_THRESHOLD) {
    starvationBonus = 300 + (waitingTime - STARVATION_THRESHOLD) * 5;
  }

  let emergencyBonus = isEmergency ? 1000 : 0;

  return {
    densityScore: Math.round(densityScore),
    waitingScore,
    starvationBonus,
    emergencyBonus,
    total: Math.round(densityScore + waitingScore + starvationBonus + emergencyBonus),
    isStarving: waitingTime >= STARVATION_THRESHOLD,
  };
}

// Select next phase lane
export function selectNextPhase(roads, currentDirection, emergencyLanes = [], recentlyUsedLane = null) {
  if (emergencyLanes && emergencyLanes.length > 0) {
    return resolveAmbulancePriority(emergencyLanes, roads, recentlyUsedLane);
  }

  const starvedLanes = DIRECTIONS.filter(d => d !== currentDirection && (roads[d]?.waitingTime >= STARVATION_THRESHOLD));
  if (starvedLanes.length > 0) {
    starvedLanes.sort((a, b) => (roads[b]?.waitingTime || 0) - (roads[a]?.waitingTime || 0));
    return starvedLanes[0];
  }

  let bestDir = null;
  let maxScore = -1;

  DIRECTIONS.forEach(dir => {
    if (dir !== currentDirection) {
      const priority = calculatePriority(roads[dir]);
      if (priority.total > maxScore) {
        maxScore = priority.total;
        bestDir = dir;
      }
    }
  });

  return bestDir || DIRECTIONS.find(d => d !== currentDirection);
}

// Resolve Ambulance Priority
export function resolveAmbulancePriority(ambulanceLanes, roads, recentlyUsedLane) {
  if (ambulanceLanes.length === 1) {
    return ambulanceLanes[0];
  }

  let highestDensity = -1;
  let topLanes = [];

  ambulanceLanes.forEach(dir => {
    const d = roads[dir]?.density || 0;
    if (d > highestDensity) {
      highestDensity = d;
      topLanes = [dir];
    } else if (d === highestDensity) {
      topLanes.push(dir);
    }
  });

  if (topLanes.length === 1) {
    return topLanes[0];
  }

  const notRecentlyUsed = topLanes.find(d => d !== recentlyUsedLane);
  return notRecentlyUsed || topLanes[0];
}

// Detect abnormal congestion
export function detectCongestion(previousDensity, currentDensity) {
  if (!previousDensity || previousDensity <= 0) return null;
  const increase = ((currentDensity - previousDensity) / previousDensity) * 100;
  if (increase >= 100) {
    return {
      detected: true,
      increase: Math.round(increase),
      previous: previousDensity,
      current: currentDensity,
    };
  }
  return null;
}

// Short term prediction
export function predictTraffic(history) {
  if (!history || history.length < 3) return null;
  const recent = history.slice(-5);
  const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const firstHalf = recent.slice(0, Math.floor(recent.length / 2));
  const secondHalf = recent.slice(Math.floor(recent.length / 2));
  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
  const trend = secondAvg - firstAvg;
  const predicted = Math.max(0, Math.round((avg + trend * 1.5) * 10) / 10);

  let risk = 'LOW';
  if (predicted > 25) risk = 'HIGH';
  else if (predicted > 12) risk = 'MEDIUM';

  return {
    current: recent[recent.length - 1],
    predicted,
    trend: trend > 0.5 ? 'INCREASING' : trend < -0.5 ? 'DECREASING' : 'STABLE',
    risk,
  };
}

export function checkAnyLaneOver30(roads) {
  return DIRECTIONS.some(d => (roads[d]?.density || 0) > 30);
}

export function getFixedGreenTime() {
  return 30;
}
