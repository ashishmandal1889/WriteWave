import app from './src/app.js';
import config from './src/config/environment.js';
import connectDB from './src/config/db.js';
import { seedDatabase } from './src/utils/seeder.js';

const PORT = config.port;

// Connect to MongoDB and start HTTP listener
const startServer = async () => {
  if (config.isProduction) {
    const missingVars = [];
    if (!config.mongoUri) missingVars.push('MONGODB_URI');
    if (!config.jwtSecret) missingVars.push('JWT_SECRET');
    if (!config.clientUrl) missingVars.push('CLIENT_URL');
    if (missingVars.length > 0) {
      console.error(`Missing required production environment variable(s): ${missingVars.join(', ')}`);
    }
  }

  await connectDB();
  await seedDatabase();

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`===============================================`);
    console.log(`🚀 ${config.appName} Independent Publishing Platform`);
    console.log(`📡 Port:        ${PORT}`);
    console.log(`🌍 Environment: ${config.nodeEnv}`);
    console.log(`🔗 Health Check: http://localhost:${PORT}${config.apiPrefix}/health`);
    console.log(`💻 Client URL:  ${config.clientUrl}`);
    console.log(`===============================================`);
  });

  // Handle unhandled Promise rejections
  process.on('unhandledRejection', (reason, promise) => {
    console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (err) => {
    console.error('💥 Uncaught Exception thrown:', err);
    process.exit(1);
  });

  // Handle graceful shutdown on process termination signals
  const handleGracefulShutdown = (signal) => {
    console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      console.log('💤 HTTP server closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
};

startServer();
