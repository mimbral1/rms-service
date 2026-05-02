export class OutboxEvent {
  constructor({
    id = null,
    aggregateId,
    aggregateType,
    topic,
    eventName,
    payload,
    status = 'pending',
    retryCount = 0,
    createdAt = null,
    processedAt = null,
    lastError = null
  }) {
    this.id = id;
    this.aggregateId = aggregateId;
    this.aggregateType = aggregateType;
    this.topic = topic;
    this.eventName = eventName;
    this.payload = payload;
    this.status = status;
    this.retryCount = retryCount;
    this.createdAt = createdAt;
    this.processedAt = processedAt;
    this.lastError = lastError;
  }

  static create(data) {
    if (!data.aggregateId) throw new Error('aggregateId is required');
    if (!data.aggregateType) throw new Error('aggregateType is required');
    if (!data.topic) throw new Error('topic is required');
    if (!data.eventName) throw new Error('eventName is required');
    if (!data.payload) throw new Error('payload is required');

    return new OutboxEvent(data);
  }
}