// ============================================================
// SMARTFLOW – Backend Server Entry Point
// Express.js REST API Server running on port 3001
// ============================================================

import express from 'express';
import cors from 'cors';
import trafficRoutes from './routes/trafficRoutes.js';
import { trafficService } from './services/trafficControllerService.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Register Traffic REST API Routes
app.use('/api/traffic', trafficRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ONLINE', message: 'SMARTFLOW Backend Traffic Controller Server' });
});

// Auto-start traffic controller state machine loop on server launch
trafficService.start();

// Start Server
app.listen(PORT, () => {
  console.log(`============================================================`);
  console.log(`🚦 SMARTFLOW Traffic Signal Controller Backend Running`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`📊 Status API: http://localhost:${PORT}/api/traffic/status`);
  console.log(`============================================================`);
});
