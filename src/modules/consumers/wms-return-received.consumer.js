import { createKafkaConsumer } from '../../config/kafka.js';
import { logger } from '../../shared/utils/logger.js';
import { RequestSqlRepository } from '../request/infrastructure/request.sql.repository.js';
import { REQUEST_STATUS } from '../../shared/constants/request-status.js';

const requestRepository = new RequestSqlRepository();

export async function startWmsReturnReceivedConsumer() {
  const consumer = createKafkaConsumer('rms-wms-return-received-consumer');

  await consumer.connect();

  await consumer.subscribe({
    topic: 'wms.return.received',
    fromBeginning: false
  });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const payload = JSON.parse(message.value.toString());

      logger.info({
        topic,
        requestId: payload.requestId,
        warehouseId: payload.warehouseId
      }, 'WMS return received');

      const request = await requestRepository.findById(payload.requestId);

      if (!request) {
        logger.warn({
          requestId: payload.requestId
        }, 'RMS Request not found for WMS return received event');

        return;
      }

      await requestRepository.updateStatus(payload.requestId, {
        fromStatus: request.status,
        toStatus: REQUEST_STATUS.RETURN_RECEIVED,
        action: 'wms_return_received',
        comment: payload.comment || 'Return received in warehouse',
        userId: 'wms-service'
      });
    }
  });
}
