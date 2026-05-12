const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

const env = require('./config/env');
const logger = require('./config/logger');
const apiRoutes = require('./routes');
const { notFoundMiddleware, errorHandlerMiddleware } = require('./app/middlewares');

const app = express();

app.use(cors());
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '3mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(env.apiPrefix, apiRoutes);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

app.listen(env.port, () => {
  logger.info(`🚀 ${env.appName} listening on port ${env.port}`, {
    env: env.nodeEnv,
    apiPrefix: env.apiPrefix,
  });
});