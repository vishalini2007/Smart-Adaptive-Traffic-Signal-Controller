import { useState, useEffect, useCallback, useRef } from 'react';
import {
  DIRECTIONS,
  calculatePriority,
  calculateGreenTime,
  selectNextPhase,
  resolveAmbulancePriority,
  checkAnyLaneOver30,
  detectCongestion,
  predictTraffic,
  YELLOW_DURATION,
  ALL_RED_DURATION,
  DEFAULT_PEDESTRIAN_DURATION,
  STARVATION_THRESHOLD,
  getFixedGreenTime,
  MIN_GREEN_NORMAL,
  MIN_GREEN_HIGH_DENSITY_PED,
  calculatePedestrianDemand,
} from '../services/trafficAlgorithm';
import {
  createInitialRoadState,
  simulationTick,
  generateFixedMetrics,
  generateAdaptiveMetrics,
} from '../services/simulation';
import {
  fetchTrafficStatus,
  postStartController,
  postStopController,
  postResetController,
  postManualControl,
} from '../services/api';

const PHASE_STATES = {
  GREEN: 'GREEN',
  YELLOW: 'YELLOW',
  ALL_RED: 'ALL_RED',
  PEDESTRIAN: 'PEDESTRIAN',
  BLUE: 'BLUE',
};

export default function useTrafficController() {
  // Core state
  const [roads, setRoads] = useState(() => createInitialRoadState('NORMAL'));
  const [isRunning, setIsRunning] = useState(true);
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [mode, setMode] = useState('ADAPTIVE');
  const [scenario, setScenario] = useState('NORMAL');
  const [elapsedTime, setElapsedTime] = useState(0);

  // Signal state
  const [activeDirection, setActiveDirection] = useState('NORTH');
  const [phaseState, setPhaseState] = useState(PHASE_STATES.GREEN);
  const [phaseTimer, setPhaseTimer] = useState(25);
  const [nextDirection, setNextDirection] = useState('EAST');
  const [recentlyUsedLane, setRecentlyUsedLane] = useState('NORTH');

  // Elapsed green time
  const [currentGreenElapsed, setCurrentGreenElapsed] = useState(0);

  // Emergency / Ambulance
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [emergencyDirection, setEmergencyDirection] = useState(null);
  const [emergencyLanes, setEmergencyLanes] = useState([]);

  // Pedestrian Priority State
  const [pedestrianRequest, setPedestrianRequest] = useState(false);
  const [pedestrianCount, setPedestrianCount] = useState(35);
  const [pedestrianDuration, setPedestrianDuration] = useState(DEFAULT_PEDESTRIAN_DURATION);
  const [pedestrianDemand, setPedestrianDemand] = useState(() => calculatePedestrianDemand(35));
  const [pendingRequests, setPendingRequests] = useState(0);
  const [pedestrianActive, setPedestrianActive] = useState(false);
  const [pedestrianDirection, setPedestrianDirection] = useState(null);
  const [pedestrianCountdown, setPedestrianCountdown] = useState(0);
  const [pedestrianWalkStatus, setPedestrianWalkStatus] = useState('IDLE');

  // Alerts & predictions
  const [congestionAlerts, setCongestionAlerts] = useState([]);
  const [predictions, setPredictions] = useState({});

  // Metrics
  const [fixedMetrics, setFixedMetrics] = useState({ throughput: 0, avgWaiting: 0, maxWaiting: 0, maxQueue: 0, vehiclesProcessed: 0 });
  const [adaptiveMetrics, setAdaptiveMetrics] = useState({ throughput: 0, avgWaiting: 0, maxWaiting: 0, maxQueue: 0, vehiclesProcessed: 0 });
  const [safetyViolations, setSafetyViolations] = useState(0);

  // History logs
  const [chartHistory, setChartHistory] = useState([]);
  const [priorities, setPriorities] = useState({});
  const [phaseHistory, setPhaseHistory] = useState([]);

  // Mutable ref for current state inside tick
  const stateRef = useRef({});
  stateRef.current = {
    roads, activeDirection, phaseState, phaseTimer, mode,
    scenario, emergencyActive, emergencyDirection, emergencyLanes,
    pedestrianRequest, pedestrianCount, pedestrianDuration, pedestrianDemand,
    pendingRequests, pedestrianActive, pedestrianDirection, pedestrianCountdown,
    pedestrianWalkStatus, elapsedTime, nextDirection, recentlyUsedLane, currentGreenElapsed,
    isBackendConnected,
  };

  // ============================================================
  // Backend Status Polling Hook (GET /api/traffic/status)
  // Seamlessly updates UI when Express server is running
  // ============================================================
  useEffect(() => {
    const pollBackend = async () => {
      const status = await fetchTrafficStatus();
      if (status && status.signals) {
        setIsBackendConnected(true);
        setActiveDirection(status.currentDirection);
        setPhaseState(status.phase);
        setPhaseTimer(status.remainingTime);

        setRoads(prev => {
          const updated = { ...prev };
          DIRECTIONS.forEach(dir => {
            if (updated[dir]) {
              updated[dir].signal = status.signals[dir] || 'RED';
            }
          });
          return updated;
        });
      } else {
        setIsBackendConnected(false);
      }
    };

    const pollInterval = setInterval(pollBackend, 1000);
    pollBackend();
    return () => clearInterval(pollInterval);
  }, []);

  // Helper to update signal light strings on roads
  const updateSignals = useCallback((currentRoads, activeDir, phase) => {
    const updated = { ...currentRoads };
    DIRECTIONS.forEach(dir => {
      let signal = 'RED';
      if (phase === PHASE_STATES.GREEN && dir === activeDir) {
        signal = 'GREEN';
      } else if (phase === PHASE_STATES.BLUE && dir === activeDir) {
        signal = 'BLUE';
      } else if (phase === PHASE_STATES.YELLOW && dir === activeDir) {
        signal = 'YELLOW';
      }

      updated[dir] = {
        ...updated[dir],
        signal,
        phase: dir === activeDir ? phase : 'WAITING',
      };
    });
    return updated;
  }, []);

  const updatePriorities = useCallback((currentRoads) => {
    const newPriorities = {};
    DIRECTIONS.forEach(dir => {
      newPriorities[dir] = calculatePriority(
        currentRoads[dir],
        stateRef.current.emergencyDirection === dir
      );
    });
    setPriorities(newPriorities);
    return newPriorities;
  }, []);

  const updatePredictions = useCallback((currentRoads) => {
    const newPredictions = {};
    DIRECTIONS.forEach(dir => {
      const road = currentRoads[dir];
      if (road.history && road.history.length >= 3) {
        newPredictions[dir] = predictTraffic(road.history);
      }
    });
    setPredictions(newPredictions);
  }, []);

  const checkCongestion = useCallback((currentRoads) => {
    const alerts = [];
    DIRECTIONS.forEach(dir => {
      const road = currentRoads[dir];
      const result = detectCongestion(road.previousDensity, road.density);
      if (result) {
        alerts.push({ direction: dir, ...result });
      }
    });
    if (alerts.length > 0) {
      setCongestionAlerts(alerts);
      setTimeout(() => setCongestionAlerts([]), 8000);
    }
  }, []);

  // Main simulation tick
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const s = stateRef.current;

      setElapsedTime(prev => prev + 1);

      // Simulation tick for traffic density
      setRoads(prevRoads => {
        let newRoads = simulationTick(prevRoads, s.scenario, s.activeDirection);
        // Only override local signals if backend is offline
        if (!s.isBackendConnected) {
          newRoads = updateSignals(newRoads, s.activeDirection, s.phaseState);
        }
        updatePriorities(newRoads);

        if ((s.elapsedTime + 1) % 3 === 0) {
          updatePredictions(newRoads);
          checkCongestion(newRoads);
        }

        return newRoads;
      });

      // Track green elapsed time
      if (s.phaseState === PHASE_STATES.GREEN) {
        setCurrentGreenElapsed(prev => prev + 1);
      } else {
        setCurrentGreenElapsed(0);
      }

      // If connected to Express backend server, the server drives signal transitions!
      if (s.isBackendConnected) return;

      // Timer countdown & transition logic when offline
      setPhaseTimer(prev => {
        const remaining = prev - 1;

        if (remaining <= 0) {
          if (s.phaseState === PHASE_STATES.GREEN || s.phaseState === PHASE_STATES.BLUE) {
            setPhaseState(PHASE_STATES.YELLOW);
            return YELLOW_DURATION;
          } else if (s.phaseState === PHASE_STATES.YELLOW) {
            setPhaseState(PHASE_STATES.ALL_RED);
            return ALL_RED_DURATION;
          } else if (s.phaseState === PHASE_STATES.ALL_RED) {
            if (s.emergencyActive && s.emergencyLanes && s.emergencyLanes.length > 0) {
              const winnerLane = resolveAmbulancePriority(
                s.emergencyLanes,
                stateRef.current.roads,
                s.recentlyUsedLane
              );
              setEmergencyDirection(winnerLane);
              setActiveDirection(winnerLane);
              setRecentlyUsedLane(winnerLane);
              setPhaseState(PHASE_STATES.BLUE);
              return 20;
            }

            if (s.pedestrianRequest || s.pedestrianActive) {
              setPhaseState(PHASE_STATES.PEDESTRIAN);
              setPedestrianActive(true);
              setPedestrianWalkStatus('WALK');
              const dur = s.pedestrianDuration || DEFAULT_PEDESTRIAN_DURATION;
              setPedestrianCountdown(dur);
              return dur;
            }

            const anyOver30 = checkAnyLaneOver30(stateRef.current.roads);

            const nextDir = s.mode === 'FIXED'
              ? DIRECTIONS[(DIRECTIONS.indexOf(s.activeDirection) + 1) % 4]
              : selectNextPhase(
                stateRef.current.roads,
                s.activeDirection,
                [],
                s.recentlyUsedLane
              );

            setActiveDirection(nextDir);
            setRecentlyUsedLane(nextDir);
            setPhaseState(PHASE_STATES.GREEN);

            const road = stateRef.current.roads[nextDir];
            const isStarvation = (road?.waitingTime || 0) >= STARVATION_THRESHOLD;
            const greenTime = s.mode === 'FIXED'
              ? getFixedGreenTime()
              : calculateGreenTime(road?.density || 0, anyOver30, isStarvation);

            const afterNext = selectNextPhase(stateRef.current.roads, nextDir, [], nextDir);
            setNextDirection(afterNext);

            setPhaseHistory(prevHistory => [
              ...prevHistory.slice(-8),
              { direction: nextDir, time: Date.now(), greenTime, density: road?.density || 0 },
            ]);

            return greenTime;
          } else if (s.phaseState === PHASE_STATES.PEDESTRIAN) {
            setPedestrianWalkStatus("DON'T WALK");
            setPedestrianActive(false);

            if (s.pendingRequests > 0) {
              setPendingRequests(prev => Math.max(0, prev - 1));
            } else {
              setPedestrianRequest(false);
              setPedestrianDirection(null);
            }

            setPedestrianCountdown(0);
            setPhaseState(PHASE_STATES.ALL_RED);
            return ALL_RED_DURATION;
          }
        }

        if (s.phaseState === PHASE_STATES.PEDESTRIAN) {
          setPedestrianCountdown(remaining);
        }

        return remaining;
      });

      // Update metrics
      if ((stateRef.current.elapsedTime + 1) % 5 === 0) {
        setFixedMetrics(generateFixedMetrics(stateRef.current.elapsedTime + 1));
        setAdaptiveMetrics(prev =>
          generateAdaptiveMetrics(stateRef.current.elapsedTime + 1, stateRef.current.roads)
        );
      }

      // Update chart history
      if ((stateRef.current.elapsedTime + 1) % 3 === 0) {
        setChartHistory(prevHistory => {
          const r = stateRef.current.roads;
          const time = new Date().toLocaleTimeString([], { minute: '2-digit', second: '2-digit' });
          return [
            ...prevHistory.slice(-30),
            {
              time,
              north: r.NORTH?.density || 0,
              south: r.SOUTH?.density || 0,
              east: r.EAST?.density || 0,
              west: r.WEST?.density || 0,
              throughput: stateRef.current.mode === 'ADAPTIVE'
                ? (120 + Math.random() * 25) : (75 + Math.random() * 15),
              avgWait: DIRECTIONS.reduce((sum, d) => sum + (r[d]?.waitingTime || 0), 0) / 4,
              queueLength: DIRECTIONS.reduce((sum, d) => sum + (r[d]?.waiting || 0), 0),
            },
          ];
        });
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, updatePriorities, updatePredictions, checkCongestion, updateSignals]);

  // Actions connecting to backend REST API
  const startSimulation = useCallback(() => {
    setIsRunning(true);
    postStartController();
  }, []);

  const pauseSimulation = useCallback(() => {
    setIsRunning(false);
    postStopController();
  }, []);

  const resetSimulation = useCallback(() => {
    setIsRunning(true);
    postResetController();
    setRoads(createInitialRoadState(scenario));
    setActiveDirection('NORTH');
    setPhaseState(PHASE_STATES.GREEN);
    setPhaseTimer(25);
    setNextDirection('EAST');
    setRecentlyUsedLane('NORTH');
    setElapsedTime(0);
    setEmergencyActive(false);
    setEmergencyDirection(null);
    setEmergencyLanes([]);
    setPedestrianRequest(false);
    setPedestrianCount(35);
    setPedestrianDemand(calculatePedestrianDemand(35));
    setPendingRequests(0);
    setPedestrianActive(false);
    setPedestrianDirection(null);
    setPedestrianCountdown(0);
    setPedestrianWalkStatus('IDLE');
    setCongestionAlerts([]);
    setPredictions({});
    setFixedMetrics({ throughput: 0, avgWaiting: 0, maxWaiting: 0, maxQueue: 0, vehiclesProcessed: 0 });
    setAdaptiveMetrics({ throughput: 0, avgWaiting: 0, maxWaiting: 0, maxQueue: 0, vehiclesProcessed: 0 });
    setSafetyViolations(0);
    setChartHistory([]);
    setPhaseHistory([]);
    setPriorities({});
  }, [scenario]);

  const changeScenario = useCallback((newScenario) => {
    setScenario(newScenario);
    setRoads(createInitialRoadState(newScenario));
  }, []);

  const changeMode = useCallback((newMode) => {
    setMode(newMode);
  }, []);

  const updatePedestrianCountConfig = useCallback((count) => {
    const num = Math.max(0, parseInt(count, 10) || 0);
    setPedestrianCount(num);
    setPedestrianDemand(calculatePedestrianDemand(num));
  }, []);

  const updatePedestrianDurationConfig = useCallback((durationSec) => {
    const dur = Math.max(5, Math.min(60, parseInt(durationSec, 10) || 15));
    setPedestrianDuration(dur);
  }, []);

  const triggerPedestrianRequest = useCallback((direction = 'NORTH', countOverride = null) => {
    setIsRunning(true);
    const targetCount = countOverride !== null ? countOverride : stateRef.current.pedestrianCount;
    const demand = calculatePedestrianDemand(targetCount);
    setPedestrianCount(targetCount);
    setPedestrianDemand(demand);

    const s = stateRef.current;
    if (s.pedestrianRequest || s.pedestrianActive) {
      setPendingRequests(prev => prev + 1);
      return;
    }

    setPedestrianRequest(true);
    setPedestrianDirection(direction);
    setPedestrianWalkStatus('QUEUED');

    if (s.isBackendConnected) {
      postManualControl(direction, 'GREEN');
      return;
    }

    if (s.phaseState === PHASE_STATES.GREEN) {
      const activeLaneDensity = s.roads[s.activeDirection]?.density || 0;
      const minRequiredGreen = activeLaneDensity > 30 ? MIN_GREEN_HIGH_DENSITY_PED : MIN_GREEN_NORMAL;

      if (s.currentGreenElapsed < minRequiredGreen) {
        setPhaseTimer(minRequiredGreen - s.currentGreenElapsed);
      } else {
        setPhaseState(PHASE_STATES.YELLOW);
        setPhaseTimer(YELLOW_DURATION);
      }
    }
  }, []);

  const activateEmergency = useCallback((lanesInput) => {
    const lanes = Array.isArray(lanesInput) ? lanesInput : [lanesInput];
    if (lanes.length === 0) return;

    setIsRunning(true);
    setEmergencyActive(true);
    setEmergencyLanes(lanes);

    const s = stateRef.current;
    const winnerLane = resolveAmbulancePriority(lanes, s.roads, s.recentlyUsedLane);
    setEmergencyDirection(winnerLane);

    if (s.isBackendConnected) {
      postManualControl(winnerLane, 'GREEN');
      return;
    }

    setPhaseState(PHASE_STATES.YELLOW);
    setPhaseTimer(YELLOW_DURATION);
    setRoads(prev => updateSignals(prev, s.activeDirection, PHASE_STATES.YELLOW));
  }, [updateSignals]);

  const deactivateEmergency = useCallback(() => {
    setEmergencyActive(false);
    setEmergencyDirection(null);
    setEmergencyLanes([]);
    setPhaseState(PHASE_STATES.YELLOW);
    setPhaseTimer(YELLOW_DURATION);
    if (stateRef.current.isBackendConnected) {
      postStartController();
    }
  }, []);

  const isStarvingAny = DIRECTIONS.some(d => (roads[d]?.waitingTime || 0) >= STARVATION_THRESHOLD);
  const isAnyDensityOver30 = checkAnyLaneOver30(roads);

  return {
    roads,
    isRunning,
    isBackendConnected,
    mode,
    scenario,
    elapsedTime,
    activeDirection,
    phaseState,
    phaseTimer,
    nextDirection,
    recentlyUsedLane,
    emergencyActive,
    emergencyDirection,
    emergencyLanes,

    pedestrianRequest,
    pedestrianCount,
    pedestrianDuration,
    pedestrianDemand,
    pendingRequests,
    pedestrianActive,
    pedestrianDirection,
    pedestrianCountdown,
    pedestrianWalkStatus,

    congestionAlerts,
    predictions,
    fixedMetrics,
    adaptiveMetrics,
    safetyViolations,
    chartHistory,
    priorities,
    phaseHistory,
    isStarvingAny,
    isAnyDensityOver30,

    startSimulation,
    pauseSimulation,
    resetSimulation,
    changeScenario,
    changeMode,
    triggerPedestrianRequest,
    updatePedestrianCountConfig,
    updatePedestrianDurationConfig,
    activateEmergency,
    deactivateEmergency,
  };
}
