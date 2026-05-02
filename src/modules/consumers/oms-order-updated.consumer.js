import { createKafkaConsumer } from '../../config/kafka.js';
import { logger } from '../../shared/utils/logger.js';

export async function startOmsOrderUpdatedConsumer() {
  const consumer = createKafkaConsumer('rms-oms-order-updated-consumer');

  await consumer.connect();

  await consumer.subscribe({
    topic: 'oms.order.updated',
    fromBeginning: false
  });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const payload = JSON.parse(message.value.toString());

      logger.info({
        topic,
        orderId: payload.orderId,
        status: payload.status
      }, 'OMS order updated received');
    }
  });
}
