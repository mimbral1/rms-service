import { OutboxEvent } from '../domain/OutboxEvent.js';

export class CreateOutboxEventUseCase {
  constructor({ outboxRepository }) {
    this.outboxRepository = outboxRepository;
  }

  async execute(input) {
    const event = OutboxEvent.create(input);

    return this.outboxRepository.create({
      aggregateId: event.aggregateId,
      aggregateType: event.aggregateType,
      topic: event.topic,
      eventName: event.eventName,
      payload: event.payload,
      status: event.status,
      retryCount: event.retryCount
    });
  }
}