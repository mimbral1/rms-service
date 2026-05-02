import { prisma } from '../../../config/database.js';

export class OutboxSqlRepository {
  async create(data) {
    const event = await prisma.outboxEvent.create({
      data: {
        aggregateId: data.aggregateId,
        aggregateType: data.aggregateType,
        topic: data.topic,
        eventName: data.eventName,
        payload: JSON.stringify(data.payload),
        status: data.status || 'pending',
        retryCount: data.retryCount || 0
      }
    });

    return this.toDomain(event);
  }

  async findPending(limit = 50) {
    const events = await prisma.outboxEvent.findMany({
      where: {
        status: {
          in: ['pending', 'failed']
        },
        retryCount: {
          lt: 5
        }
      },
      orderBy: {
        createdAt: 'asc'
      },
      take: limit
    });

    return events.map(event => this.toDomain(event));
  }

  async markAsProcessing(id) {
    const event = await prisma.outboxEvent.update({
      where: { id },
      data: {
        status: 'processing'
      }
    });

    return this.toDomain(event);
  }

  async markAsProcessed(id) {
    const event = await prisma.outboxEvent.update({
      where: { id },
      data: {
        status: 'processed',
        processedAt: new Date(),
        lastError: null
      }
    });

    return this.toDomain(event);
  }

  async markAsFailed(id, error) {
    const event = await prisma.outboxEvent.update({
      where: { id },
      data: {
        status: 'failed',
        retryCount: {
          increment: 1
        },
        lastError: error?.message || String(error)
      }
    });

    return this.toDomain(event);
  }

  toDomain(record) {
    return {
      id: record.id,
      aggregateId: record.aggregateId,
      aggregateType: record.aggregateType,
      topic: record.topic,
      eventName: record.eventName,
      payload: this.parsePayload(record.payload),
      status: record.status,
      retryCount: record.retryCount,
      createdAt: record.createdAt,
      processedAt: record.processedAt,
      lastError: record.lastError
    };
  }

  parsePayload(payload) {
    if (!payload) return null;

    try {
      return JSON.parse(payload);
    } catch {
      return payload;
    }
  }
}