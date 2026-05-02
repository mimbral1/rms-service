import { createKafkaConsumer } from '../../config/kafka.js';
import { logger } from '../../shared/utils/logger.js';
import { RequestSqlRepository } from '../request/infrastructure/request.sql.repository.js';
import { REQUEST_STATUS } from '../../shared/constants/request-status.js';

const requestRepository = new RequestSqlRepository();

export async function startInventoryReturnProcessedConsumer() {
  const consumer = createKafkaConsumer('rms-inventory-return-processed-consumer');

  await consumer.connect();

  await consumer.subscribe({
    topic: 'inventory.return.processed',
    fromBeginning: false
  });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const payload = JSON.parse(message.value.toString());

      logger.info({
        topic,
        requestId: payload.requestId,
        result: payload.result
      }, 'Inventory return processed received');

      const request = await requestRepository.findById(payload.requestId);

      if (!request) {
        logger.warn({
          requestId: payload.requestId
        }, 'RMS Request not found for inventory return processed event');

        return;
      }

      await requestRepository.updateStatus(payload.requestId, {
        fromStatus: request.status,
        toStatus: REQUEST_STATUS.RETURN_INSPECTED,
        action: 'inventory_return_processed',
        comment: payload.comment || 'Returned stock processed by inventory service',
        userId: 'inventory-service'
      });
    }
  });
}
