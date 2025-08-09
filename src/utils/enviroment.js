import joi from 'joi';
import path from 'path';
import dotenv from 'dotenv';
import { logger } from '../config/winston.js';

const nodeEnv = process.env.NODE_ENV || 'development';

const envPath = `.env${
  nodeEnv === 'production' ? '.production' : '.development'
}`;
dotenv.config({ path: path.resolve(process.cwd(), envPath) });

const envSchema = joi
  .object({
    PORT: joi.number().default(3000),
    MONGODB_URL: joi.string().required(),
    JWT_SECRET: joi.string().required(),
    IMAGE_KIT_PUBLIC_KEY: joi.string().required(),
    IMAGE_KIT_PRIVATE_KEY: joi.string().required(),
    IMAGE_KIT_END_POINT: joi.string().required(),
  })
  .unknown();

const { error, value, warning } = envSchema.validate(process.env);

if (error) {
  logger.info(`Error occurd in the .env file! ${error.message}`);
}
if (warning) {
  logger.warn(warning.message);
}
const env = {};
env.PORT = value.PORT;
env.MONGODB_URL = value.MONGODB_URL;
env.NODE_ENV = value.NODE_ENV;
env.ENCRYPTION_KEY = value.ENCRYPTION_KEY;
env.JWT_SECRET = value.JWT_SECRET;
env.APP_PASSWORD = value.APP_PASSWORD;
env.APP_EMAIL = value.APP_EMAIL;
env.REDIS_PORT = value.REDIS_PORT;
env.REDIS_PASSWORD = value.REDIS_PASSWORD;
env.REDIS_HOST = value.REDIS_HOST;
env.REDIS_USERNAME = value.REDIS_USERNAME;
env.IMAGE_KIT_PUBLIC_KEY = value.IMAGE_KIT_PUBLIC_KEY;
env.IMAGE_KIT_PRIVATE_KEY = value.IMAGE_KIT_PRIVATE_KEY;
env.IMAGE_KIT_END_POINT = value.IMAGE_KIT_END_POINT;

export { env };
