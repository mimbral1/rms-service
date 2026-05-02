import { createKafkaConsumer } from '../../config/kafka.js';
import { logger } from '../../shared/utils/logger.js';

export async function startCsxCaseCreatedConsumer() {
  const consumer = createKafkaConsumer('rms-csx-case-created-consumer');

  await consumer.connect();

  await consumer.subscribe({
    topic: 'csx.case.requires-return',
    fromBeginning: false
  });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const payload = JSON.parse(message.value.toString());

      logger.info({
        topic,
        payload
      }, 'CSX case requires return received');
    }
  });
}
