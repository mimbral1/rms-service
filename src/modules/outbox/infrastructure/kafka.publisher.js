import { kafkaProducer } from '../../../config/kafka.js';
import { logger } from '../../../shared/utils/logger.js';

let connected = false;

export class KafkaPublisher {
  async connect() {
    if (connected) return;

    await kafkaProducer.connect();
    connected = true;

    logger.info('Kafka producer connected');
  }

  async publish(event) {
    await this.connect();

    await kafkaProducer.send({
      topic: event.topic,
      messages: [
        {
          key: event.aggregateId,
          value: JSON.stringify(event.payload),
          headers: {
            eventName: event.eventName,
            aggregateType: event.aggregateType,
            aggregateId: event.aggregateId
          }
        }
      ]
    });

    logger.info({
      topic: event.topic,
      eventName: event.eventName,
      aggregateId: event.aggregateId
    }, 'Kafka event published');
  }
}