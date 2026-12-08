// ============================================================
// SMARTFLOW – Simulation Engine
// Multi-vehicle vehicle type counts & density generator
// ============================================================

import {
  DIRECTIONS,
  calculateLaneDensity,
  calculateTotalVehicles,
  getDensityCategory,
} from './trafficAlgorithm.js';

// Helper for random int
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate realistic vehicle composition
function generateVehiclesComposition(targetDensityFactor = 1.0) {
  const cycle = rand(0, Math.round(5 * targetDensityFactor));
  const bike = rand(1, Math.round(8 * targetDensityFactor));
  const auto = rand(0, Math.round(6 * targetDensityFactor));
  const car = rand(1, Math.round(10 * targetDensityFactor));
  const van = rand(0, Math.round(4 * targetDensityFactor));
  const heavy = rand(0, Math.round(3 * targetDensityFactor));

  const vehicleObj = { cycle, bike, auto, car, van, heavy };
  const density = calculateLaneDensity(vehicleObj);
  const totalCount = calculateTotalVehicles(vehicleObj);

  return { vehicleObj, density, totalCount };
}

// Scenarios
export const SCENARIOS = {
  NORMAL: {
    label: 'Normal Traffic',
    factor: { NORTH: 1.0, SOUTH: 0.9, EAST: 0.7, WEST: 0.8 },
  },
  RUSH_HOUR: {
    label: 'Rush Hour (>30 Density Spike)',
    factor: { NORTH: 2.2, SOUTH: 2.0, EAST: 1.8, WEST: 1.9 },
  },
  OFF_PEAK: {
    label: 'Off-Peak',
    factor: { NORTH: 0.3, SOUTH: 0.3, EAST: 0.2, WEST: 0.2 },
  },
  UNBALANCED: {
    label: 'Unbalanced Traffic (North Heavy)',
    factor: { NORTH: 2.5, SOUTH: 0.2, EAST: 0.2, WEST: 0.3 },
  },
};

export function createInitialRoadState(scenario = 'NORMAL') {
  const cfg = SCENARIOS[scenario] || SCENARIOS.NORMAL;
  const roads = {};

  DIRECTIONS.forEach(dir => {
    const factor = cfg.factor[dir] || 1.0;
    const { vehicleObj, density, totalCount } = generateVehiclesComposition(factor);
    roads[dir] = {
      direction: dir,
      vehiclesObj: vehicleObj,
      vehicles: totalCount,
      density,
      densityCategory: getDensityCategory(density),
      waiting: Math.floor(totalCount * 0.5),
      waitingTime: rand(0, 30),
      signal: 'RED',
      phase: 'IDLE',
      previousDensity: density,
      history: [density],
    };
  });

  return roads;
}

export function simulationTick(roads, scenario = 'NORMAL', activeGreenDir = null) {
  const cfg = SCENARIOS[scenario] || SCENARIOS.NORMAL;
  const updated = {};

  DIRECTIONS.forEach(dir => {
    const road = roads[dir];
    const factor = cfg.factor[dir] || 1.0;

    let v = { ...road.vehiclesObj };

    // If green, vehicles leave
    if (dir === activeGreenDir && road.signal === 'GREEN') {
      v.car = Math.max(0, v.car - rand(0, 2));
      v.bike = Math.max(0, v.bike - rand(0, 2));
      v.auto = Math.max(0, v.auto - rand(0, 1));
      v.heavy = Math.max(0, v.heavy - rand(0, 1));
      v.van = Math.max(0, v.van - rand(0, 1));
      v.cycle = Math.max(0, v.cycle - rand(0, 1));
    } else {
      // If red, new vehicles arrive
      if (Math.random() < 0.6) {
        if (Math.random() < 0.4) v.car += 1;
        if (Math.random() < 0.5) v.bike += 1;
        if (Math.random() < 0.3) v.auto += 1;
        if (Math.random() < 0.2) v.van += 1;
        if (Math.random() < 0.15 && factor > 1.2) v.heavy += 1;
      }
    }

    const newDensity = calculateLaneDensity(v);
    const newTotal = calculateTotalVehicles(v);

    const newWaitingTime = (road.signal === 'GREEN' || road.signal === 'BLUE') ? 0 : road.waitingTime + 1;
    const newWaiting = (road.signal === 'GREEN' || road.signal === 'BLUE')
      ? Math.max(0, road.waiting - rand(1, 2))
      : Math.min(newTotal, road.waiting + rand(0, 1));

    const history = [...(road.history || []), newDensity].slice(-20);

    updated[dir] = {
      ...road,
      vehiclesObj: v,
      vehicles: newTotal,
      previousDensity: road.density,
      density: newDensity,
      densityCategory: getDensityCategory(newDensity),
      waiting: newWaiting,
      waitingTime: newWaitingTime,
      history,
    };
  });

  return updated;
}

export function generateFixedMetrics(elapsedSeconds) {
  const cycles = Math.floor(elapsedSeconds / 120);
  return {
    throughput: Math.max(0, Math.round(75 + Math.random() * 15 + cycles * 0.4)),
    avgWaiting: Math.round(55 + Math.random() * 12),
    maxWaiting: Math.round(110 + Math.random() * 20),
    maxQueue: Math.round(25 + Math.random() * 8),
    vehiclesProcessed: Math.round(cycles * 25 + Math.random() * 15),
  };
}

export function generateAdaptiveMetrics(elapsedSeconds, roads) {
  const totalDensity = DIRECTIONS.reduce((sum, d) => sum + (roads[d]?.density || 0), 0);
  const avgWait = DIRECTIONS.reduce((sum, d) => sum + (roads[d]?.waitingTime || 0), 0) / 4;
  const maxWait = Math.max(...DIRECTIONS.map(d => roads[d]?.waitingTime || 0));
  const maxQueue = Math.max(...DIRECTIONS.map(d => roads[d]?.waiting || 0));
  const cycles = Math.floor(elapsedSeconds / 60);

  return {
    throughput: Math.max(0, Math.round(125 + Math.random() * 25 + cycles * 0.9)),
    avgWaiting: Math.round(Math.max(12, avgWait + Math.random() * 4)),
    maxWaiting: Math.round(Math.max(15, maxWait)),
    maxQueue: Math.round(Math.max(4, maxQueue)),
    vehiclesProcessed: Math.round(cycles * 45 + Math.random() * 30 + totalDensity * 0.8),
  };
}
