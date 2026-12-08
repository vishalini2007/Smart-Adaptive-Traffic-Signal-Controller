// ============================================================
// SMARTFLOW – REST API Integration Layer
// Decoupled API connector linking Express Backend to React UI
// ============================================================

const API_BASE_URL = 'http://localhost:3001/api/traffic';

let isBackendConnected = false;

export function getBackendConnectionStatus() {
  return isBackendConnected;
}

// ============================================================
// GET /api/traffic/status
// Polls backend for current traffic signal status, direction & phase
// ============================================================
export async function fetchTrafficStatus() {
  try {
    const res = await fetch(`${API_BASE_URL}/status`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    isBackendConnected = true;
    return data;
  } catch (err) {
    isBackendConnected = false;
    return null;
  }
}

// ============================================================
// POST /api/traffic/start
// ============================================================
export async function postStartController() {
  try {
    const res = await fetch(`${API_BASE_URL}/start`, { method: 'POST' });
    return await res.json();
  } catch (err) {
    console.warn('Backend connection error:', err);
    return { success: false, error: err.message };
  }
}

// ============================================================
// POST /api/traffic/stop
// ============================================================
export async function postStopController() {
  try {
    const res = await fetch(`${API_BASE_URL}/stop`, { method: 'POST' });
    return await res.json();
  } catch (err) {
    console.warn('Backend connection error:', err);
    return { success: false, error: err.message };
  }
}

// ============================================================
// POST /api/traffic/reset
// ============================================================
export async function postResetController() {
  try {
    const res = await fetch(`${API_BASE_URL}/reset`, { method: 'POST' });
    return await res.json();
  } catch (err) {
    console.warn('Backend connection error:', err);
    return { success: false, error: err.message };
  }
}

// ============================================================
// POST /api/traffic/manual
// ============================================================
export async function postManualControl(direction, phase = 'GREEN') {
  try {
    const res = await fetch(`${API_BASE_URL}/manual`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ direction, phase }),
    });
    return await res.json();
  } catch (err) {
    console.warn('Backend connection error:', err);
    return { success: false, error: err.message };
  }
}

// ============================================================
// GET /api/traffic/config & POST /api/traffic/config
// ============================================================
export async function fetchConfig() {
  try {
    const res = await fetch(`${API_BASE_URL}/config`);
    return await res.json();
  } catch (err) {
    return null;
  }
}

export async function postUpdateConfig(configData) {
  try {
    const res = await fetch(`${API_BASE_URL}/config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(configData),
    });
    return await res.json();
  } catch (err) {
    return { success: false, error: err.message };
  }
}

export { API_BASE_URL };
