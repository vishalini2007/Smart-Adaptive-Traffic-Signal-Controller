// ============================================================
// SMARTFLOW Backend – Traffic Signal Express Controller
// Maps HTTP requests to TrafficControllerService methods
// ============================================================

import { trafficService } from '../services/trafficControllerService.js';

// GET /api/traffic/status
export const getStatus = (req, res) => {
  try {
    const status = trafficService.getStatus();
    res.status(200).json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/traffic/start
export const startController = (req, res) => {
  try {
    const result = trafficService.start();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/traffic/stop
export const stopController = (req, res) => {
  try {
    const result = trafficService.stop();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/traffic/reset
export const resetController = (req, res) => {
  try {
    const result = trafficService.reset();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/traffic/manual
export const manualControl = (req, res) => {
  try {
    const { direction, phase } = req.body;
    if (!direction) {
      return res.status(400).json({ error: 'Missing direction parameter (NORTH, EAST, SOUTH, or WEST)' });
    }
    const result = trafficService.manual(direction, phase || 'GREEN');
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET /api/traffic/config
export const getConfig = (req, res) => {
  try {
    const config = trafficService.getConfig();
    res.status(200).json(config);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/traffic/config
export const updateConfig = (req, res) => {
  try {
    const result = trafficService.updateConfig(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
