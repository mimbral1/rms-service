import { app } from './app.js';
import { env } from './config/env.js';
import { logger } from './shared/utils/logger.js';
import { startOutboxPublisherJob } from './modules/outbox/jobs/outbox-publisher.job.js';
import { startConsumers } from './modules/consumers/index.js';

const server = app.listen(env.PORT, async () => {
  logger.info({
    service: 'rms-service',
    port: env.PORT,
    environment: env.NODE_ENV
  }, 'RMS Service started');

  if (env.ENABLE_OUTBOX_PUBLISHER) {
    startOutboxPublisherJob();
  }

  if (env.ENABLE_KAFKA_CONSUMERS) {
    await startConsumers();
  }
});

process.on('SIGINT', () => {
  logger.info('SIGINT received. Closing server...');
  server.close(() => process.exit(0));
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Closing server...');
  server.close(() => process.exit(0));
});
