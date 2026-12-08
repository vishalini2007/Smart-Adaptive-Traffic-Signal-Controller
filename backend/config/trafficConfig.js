// ============================================================
// SMARTFLOW Backend – Traffic Signal Configuration
// ============================================================

export const trafficConfig = {
  greenDuration: 25,       // Default GREEN duration in seconds (configurable)
  yellowDuration: 3,       // Required YELLOW clearance duration in seconds
  allRedDuration: 2,       // Required ALL-RED safety interval in seconds (configurable)
  sequence: ['NORTH', 'EAST', 'SOUTH', 'WEST'],
  directions: ['NORTH', 'EAST', 'SOUTH', 'WEST'],
};
