// ============================================================
// SMARTFLOW Backend – Traffic Signal REST API Routes
// ============================================================

import express from 'express';
import {
  getStatus,
  startController,
  stopController,
  resetController,
  manualControl,
  getConfig,
  updateConfig,
} from '../controllers/trafficController.js';

const router = express.Router();

// Traffic Status Endpoint
router.get('/status', getStatus);

// Traffic Controller State Operations
router.post('/start', startController);
router.post('/stop', stopController);
router.post('/reset', resetController);
router.post('/manual', manualControl);

// Configuration Endpoints
router.get('/config', getConfig);
router.post('/config', updateConfig);

export default router;
