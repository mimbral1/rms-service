import { OutboxSqlRepository } from '../infrastructure/outbox.sql.repository.js';
import { KafkaPublisher } from '../infrastructure/kafka.publisher.js';
import { logger } from '../../../shared/utils/logger.js';

const outboxRepository = new OutboxSqlRepository();
const kafkaPublisher = new KafkaPublisher();

let isRunning = false;

export function startOutboxPublisherJob() {
  const intervalMs = 5000;

  logger.info({
    intervalMs
  }, 'Outbox publisher job started');

  setInterval(async () => {
    if (isRunning) return;

    isRunning = true;

    try {
      const events = await outboxRepository.findPending(50);

      for (const event of events) {
        try {
          await outboxRepository.markAsProcessing(event.id);
          await kafkaPublisher.publish(event);
          await outboxRepository.markAsProcessed(event.id);
        } catch (error) {
          await outboxRepository.markAsFailed(event.id, error);

          logger.error({
            eventId: event.id,
            topic: event.topic,
            error: error.message
          }, 'Failed to publish outbox event');
        }
      }
    } catch (error) {
      logger.error({
        error: error.message
      }, 'Outbox publisher job failed');
    } finally {
      isRunning = false;
    }
  }, intervalMs);
}