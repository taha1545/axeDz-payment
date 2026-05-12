const { createLogger, format, transports } = require('winston');
const env = require('./env');

const logger = createLogger({
  level: env.nodeEnv === 'production' ? 'info' : 'debug',
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.printf(({ level, message, timestamp, stack, ...meta }) => {
      const metaString = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
      const errorStack = stack ? `\n${stack}` : '';
      return `${timestamp} [${level}] ${message}${metaString}${errorStack}`;
    }),
  ),
  transports: [new transports.Console()],
});

module.exports = logger;
