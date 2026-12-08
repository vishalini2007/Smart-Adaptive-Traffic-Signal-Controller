// ============================================================
// SMARTFLOW Backend – Traffic Signal State Machine Service
// Manages continuous sequence: NORTH -> EAST -> SOUTH -> WEST
// Enforces safety rule: Only ONE direction GREEN at any time.
// ============================================================

import { trafficConfig } from '../config/trafficConfig.js';

class TrafficControllerService {
  constructor() {
    this.config = { ...trafficConfig };
    
    // State machine variables
    this.currentDirectionIndex = 0; // 0: NORTH, 1: EAST, 2: SOUTH, 3: WEST
    this.phase = 'GREEN';           // 'GREEN', 'YELLOW', 'ALL_RED'
    this.remainingTime = this.config.greenDuration;
    this.isRunning = false;
    this.timerId = null;

    // Manual override state
    this.isManual = false;

    // Derived signal states for all 4 approaches
    this.signals = {
      NORTH: 'GREEN',
      EAST: 'RED',
      SOUTH: 'RED',
      WEST: 'RED',
    };
  }

  // ============================================================
  // Get Current Status for REST API (GET /api/traffic/status)
  // ============================================================
  getStatus() {
    return {
      currentDirection: this.getCurrentDirection(),
      phase: this.phase,
      remainingTime: this.remainingTime,
      signals: this.getSignals(),
      isRunning: this.isRunning,
      isManual: this.isManual,
      config: this.config,
    };
  }

  getCurrentDirection() {
    return this.config.sequence[this.currentDirectionIndex];
  }

  // ============================================================
  // Calculate signals ensuring strict safety (1 GREEN max)
  // ============================================================
  getSignals() {
    const currentDir = this.getCurrentDirection();
    const signals = {
      NORTH: 'RED',
      EAST: 'RED',
      SOUTH: 'RED',
      WEST: 'RED',
    };

    if (this.phase === 'GREEN') {
      signals[currentDir] = 'GREEN';
    } else if (this.phase === 'YELLOW') {
      signals[currentDir] = 'YELLOW';
    } else if (this.phase === 'ALL_RED') {
      // All 4 directions remain RED during ALL-RED safety interval
    }

    return signals;
  }

  // ============================================================
  // Start Automatic Traffic Controller (POST /api/traffic/start)
  // ============================================================
  start() {
    if (this.isRunning) {
      return { success: true, message: 'Controller is already running' };
    }

    this.isRunning = true;
    this.isManual = false;
    this.clearTimer();

    // Start 1-second interval loop
    this.timerId = setInterval(() => {
      this.tick();
    }, 1000);

    return { success: true, message: 'Automatic traffic controller started' };
  }

  // ============================================================
  // Stop Controller Safely (POST /api/traffic/stop)
  // ============================================================
  stop() {
    this.isRunning = false;
    this.clearTimer();
    return { success: true, message: 'Traffic controller stopped' };
  }

  // ============================================================
  // Reset Controller to NORTH GREEN (POST /api/traffic/reset)
  // ============================================================
  reset() {
    this.clearTimer();
    this.currentDirectionIndex = 0; // Reset to NORTH
    this.phase = 'GREEN';
    this.remainingTime = this.config.greenDuration;
    this.isManual = false;
    this.isRunning = true;

    this.timerId = setInterval(() => {
      this.tick();
    }, 1000);

    return { success: true, message: 'Controller reset to NORTH GREEN' };
  }

  // ============================================================
  // Manual Control Override (POST /api/traffic/manual)
  // Enforces safety rule: Only selected direction can be GREEN
  // ============================================================
  manual(direction, requestedPhase = 'GREEN') {
    const upperDir = direction ? direction.toUpperCase() : 'NORTH';
    const dirIndex = this.config.sequence.indexOf(upperDir);

    if (dirIndex === -1) {
      throw new Error(`Invalid direction: ${direction}. Must be NORTH, EAST, SOUTH, or WEST.`);
    }

    this.clearTimer();
    this.isRunning = false;
    this.isManual = true;

    this.currentDirectionIndex = dirIndex;
    this.phase = ['GREEN', 'YELLOW', 'RED'].includes(requestedPhase.toUpperCase())
      ? requestedPhase.toUpperCase()
      : 'GREEN';
    this.remainingTime = 0;

    return {
      success: true,
      message: `Manual override active for ${upperDir} ${this.phase}`,
      status: this.getStatus(),
    };
  }

  // ============================================================
  // Timing Configuration (GET/POST /api/traffic/config)
  // ============================================================
  getConfig() {
    return this.config;
  }

  updateConfig(newConfig) {
    if (newConfig.greenDuration && newConfig.greenDuration > 0) {
      this.config.greenDuration = parseInt(newConfig.greenDuration, 10);
    }
    if (newConfig.yellowDuration && newConfig.yellowDuration > 0) {
      this.config.yellowDuration = parseInt(newConfig.yellowDuration, 10);
    }
    if (newConfig.allRedDuration && newConfig.allRedDuration >= 0) {
      this.config.allRedDuration = parseInt(newConfig.allRedDuration, 10);
    }

    return { success: true, config: this.config };
  }

  // ============================================================
  // Core 1-Second Timer Tick & State Machine Transition
  // ============================================================
  tick() {
    this.remainingTime -= 1;

    if (this.remainingTime <= 0) {
      this.transitionPhase();
    }
  }

  // Transition sequence: GREEN -> YELLOW -> ALL_RED -> NEXT GREEN
  transitionPhase() {
    if (this.phase === 'GREEN') {
      this.phase = 'YELLOW';
      this.remainingTime = this.config.yellowDuration;
    } else if (this.phase === 'YELLOW') {
      this.phase = 'ALL_RED';
      this.remainingTime = this.config.allRedDuration;
    } else if (this.phase === 'ALL_RED') {
      // Advance to next direction in sequence: NORTH -> EAST -> SOUTH -> WEST -> NORTH
      this.currentDirectionIndex = (this.currentDirectionIndex + 1) % this.config.sequence.length;
      this.phase = 'GREEN';
      this.remainingTime = this.config.greenDuration;
    }
  }

  clearTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

// Singleton instance to prevent duplicate controller instances
export const trafficService = new TrafficControllerService();
