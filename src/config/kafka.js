import { Kafka } from 'kafkajs';
import { env } from './env.js';

export const kafka = new Kafka({
  clientId: env.KAFKA_CLIENT_ID,
  brokers: env.KAFKA_BROKERS.split(',').map(broker => broker.trim())
});

export const kafkaProducer = kafka.producer();

export function createKafkaConsumer(groupId) {
  return kafka.consumer({ groupId });
}
