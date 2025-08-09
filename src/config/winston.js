import { createLogger, format, transports } from 'winston';

const { combine, colorize, timestamp, printf } = format;
const logger = createLogger({
  level: 'info',
  format: combine(
    colorize(),
    timestamp(),
    printf(
      ({ timestamp, level, message }) => `${timestamp} ${level} ${message}`
    )
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'app.log' }),
  ],
});
export { logger };
