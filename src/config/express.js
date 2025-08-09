import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { logger } from './winston.js';
import router from './routes.js';
const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
);
app.use(
  morgan('combined', {
    stream: {
      write: (message) => {
        logger.info(message);
      },
    },
  })
);

app.use((err, req, res, next) => {});
app.use('/api', router);
export default app;
