import mongoose from 'mongoose';
import { env } from '../utils/enviroment.js';
import { logger } from './winston.js';
const connectDB = async function () {
  try {
    await mongoose.connect(env.MONGODB_URL);
  } catch (error) {
    logger.error(error.message ?? "Db can't connect due to the error ", error);
  }
};
export { connectDB };
