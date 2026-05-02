import { prisma } from '../../../config/database.js';

export class RequestItemSqlRepository {
  async findByRequestId(requestId) {
    return prisma.rmsRequestItem.findMany({
      where: { requestId },
      orderBy: {
        createdAt: 'asc'
      }
    });
  }

  async createMany(requestId, items) {
    await prisma.rmsRequestItem.createMany({
      data: items.map(item => ({
        requestId,
        orderItemId: item.orderItemId,
        sku: item.sku,
        productName: item.productName,
        quantity: item.quantity,
        reason: item.reason,
        condition: item.condition,
        resolution: item.resolution
      }))
    });

    return this.findByRequestId(requestId);
  }

  async markItemsAsRefunded({ requestId, items }) {
    const results = [];

    for (const item of items) {
      const updated = await prisma.rmsRequestItem.updateMany({
        where: {
          requestId,
          orderItemId: item.id
        },
        data: {
          resolution: 'refunded'
        }
      });

      results.push({
        orderItemId: item.id,
        quantity: item.quantity,
        updatedCount: updated.count
      });
    }

    return results;
  }

  async updateCondition({ requestId, orderItemId, condition }) {
    return prisma.rmsRequestItem.updateMany({
      where: {
        requestId,
        orderItemId
      },
      data: {
        condition
      }
    });
  }

  async updateResolution({ requestId, orderItemId, resolution }) {
    return prisma.rmsRequestItem.updateMany({
      where: {
        requestId,
        orderItemId
      },
      data: {
        resolution
      }
    });
  }
}