import mongoose from 'mongoose';
import config from '../config/environment.js';

/**
 * Health check controller
 * Confirms that the backend service is up and responsive.
 * Reports safe database connection state without exposing credentials.
 */
export const getHealth = (req, res) => {
  const dbStates = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };

  return res.status(200).json({
    success: true,
    status: 'UP',
    application: config.appName,
    environment: config.nodeEnv,
    database: dbStates[mongoose.connection.readyState] || 'unknown',
    message: 'Backend is running successfully'
  });
};

export default {
  getHealth
};
