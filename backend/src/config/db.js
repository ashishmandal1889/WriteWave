import mongoose from 'mongoose';
import config from './environment.js';

export const connectDB = async () => {
  if (!config.mongoUri) {
    console.error('MongoDB Connection Error: MONGODB_URI environment variable is required.');
    return null;
  }

  if (config.isProduction && /127\.0\.0\.1|localhost/i.test(config.mongoUri)) {
    console.error('MongoDB Configuration Error: Local MongoDB URI cannot be used in production.');
    return null;
  }

  try {
    const conn = await mongoose.connect(config.mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    return null;
  }
};

export default connectDB;
