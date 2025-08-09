import { connectDB } from './config/db.js';
import app from './config/express.js';
import { logger } from './config/winston.js';
import { env } from './utils/enviroment.js';

const start = async () => {
  try {
    connectDB()
      .then(() => {
        logger.info(`Db is connected successfully!`);
        app.listen(env.PORT, () => {
          logger.info(`Server is running on port ${env.PORT}`);
        });
      })
      .catch((err) => {
        logger.error(err);
      });
  } catch (error) {
    logger.error(error);
  }
};
start();
