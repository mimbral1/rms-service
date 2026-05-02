import { prisma } from '../../../config/database.js';
import { getPagination } from '../../../shared/utils/pagination.js';

export class RequestSqlRepository {
  async create(data) {
    return prisma.$transaction(async tx => {
      const request = await tx.rmsRequest.create({
        data: {
          flowId: data.flowId,
          orderId: data.orderId,
          csxCaseId: data.csxCaseId,
          customerId: data.customerId,
          storeId: data.storeId,
          originalStoreId: data.originalStoreId,
          status: data.status,
          reason: data.reason,
          comment: data.comment,
          creditNoteNumber: data.creditNoteNumber,
          refundAmount: data.refundAmount,
          rmaId: data.rmaId,
          createdBy: data.createdBy,
          items: {
            create: (data.items || []).map(item => ({
              orderItemId: item.orderItemId,
              sku: item.sku,
              productName: item.productName,
              quantity: item.quantity,
              reason: item.reason,
              condition: item.condition,
              resolution: item.resolution
            }))
          },
          history: {
            create: {
              fromStatus: null,
              toStatus: data.status,
              action: 'create',
              comment: data.comment,
              userId: data.createdBy
            }
          }
        },
        include: {
          items: true,
          history: true
        }
      });

      return this.toDomain(request);
    });
  }

  async replace(id, data) {
    const request = await prisma.rmsRequest.update({
      where: { id },
      data: {
        flowId: data.flowId,
        orderId: data.orderId,
        csxCaseId: data.csxCaseId,
        customerId: data.customerId,
        storeId: data.storeId,
        originalStoreId: data.originalStoreId,
        status: data.status,
        reason: data.reason,
        comment: data.comment,
        creditNoteNumber: data.creditNoteNumber,
        refundAmount: data.refundAmount,
        rmaId: data.rmaId,
        updatedBy: data.updatedBy
      },
      include: {
        items: true,
        history: true
      }
    });

    return this.toDomain(request);
  }

  async findById(id) {
    const request = await prisma.rmsRequest.findUnique({
      where: { id },
      include: {
        items: true,
        history: {
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    });

    return request ? this.toDomain(request) : null;
  }

  async list({ headers = {}, filters = {}, sortBy = 'createdAt', sortDirection = 'desc' }) {
    const pagination = getPagination(headers);

    const where = {};

    if (filters.flowId) where.flowId = filters.flowId;
    if (filters.orderId) where.orderId = filters.orderId;
    if (filters.csxCaseId) where.csxCaseId = filters.csxCaseId;
    if (filters.customerId) where.customerId = filters.customerId;
    if (filters.storeId) where.storeId = filters.storeId;
    if (filters.status) where.status = filters.status;

    const [items, total] = await Promise.all([
      prisma.rmsRequest.findMany({
        where,
        skip: pagination.skip,
        take: pagination.take,
        orderBy: {
          [this.mapSortBy(sortBy)]: sortDirection
        },
        include: {
          items: true,
          history: {
            orderBy: {
              createdAt: 'asc'
            }
          }
        }
      }),
      prisma.rmsRequest.count({ where })
    ]);

    return {
      items: items.map(item => this.toDomain(item)),
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  }

  async updateStatus(id, data) {
    return prisma.$transaction(async tx => {
      const request = await tx.rmsRequest.update({
        where: { id },
        data: {
          status: data.toStatus,
          comment: data.comment,
          creditNoteNumber: data.creditNoteNumber,
          rmaId: data.rmaId,
          updatedBy: data.userId
        },
        include: {
          items: true,
          history: true
        }
      });

      await tx.rmsRequestHistory.create({
        data: {
          requestId: id,
          fromStatus: data.fromStatus,
          toStatus: data.toStatus,
          action: data.action,
          comment: data.comment,
          userId: data.userId
        }
      });

      const updated = await tx.rmsRequest.findUnique({
        where: { id },
        include: {
          items: true,
          history: {
            orderBy: {
              createdAt: 'asc'
            }
          }
        }
      });

      return this.toDomain(updated || request);
    });
  }

  async addHistory(data) {
    return prisma.rmsRequestHistory.create({
      data: {
        requestId: data.requestId,
        fromStatus: data.fromStatus,
        toStatus: data.toStatus,
        action: data.action,
        comment: data.comment,
        userId: data.userId
      }
    });
  }

  mapSortBy(sortBy) {
    const allowed = {
      flowId: 'flowId',
      dateCreated: 'createdAt',
      dateModified: 'updatedAt',
      createdAt: 'createdAt',
      updatedAt: 'updatedAt',
      status: 'status',
      orderId: 'orderId'
    };

    return allowed[sortBy] || 'createdAt';
  }

  toDomain(record) {
    return {
      id: record.id,
      flowId: record.flowId,
      orderId: record.orderId,
      csxCaseId: record.csxCaseId,
      customerId: record.customerId,
      storeId: record.storeId,
      originalStoreId: record.originalStoreId,
      status: record.status,
      reason: record.reason,
      comment: record.comment,
      creditNoteNumber: record.creditNoteNumber,
      refundAmount: record.refundAmount,
      rmaId: record.rmaId,
      items: (record.items || []).map(item => ({
        id: item.id,
        requestId: item.requestId,
        orderItemId: item.orderItemId,
        sku: item.sku,
        productName: item.productName,
        quantity: item.quantity,
        reason: item.reason,
        condition: item.condition,
        resolution: item.resolution,
        createdAt: item.createdAt
      })),
      history: (record.history || []).map(history => ({
        id: history.id,
        requestId: history.requestId,
        fromStatus: history.fromStatus,
        toStatus: history.toStatus,
        action: history.action,
        comment: history.comment,
        userId: history.userId,
        createdAt: history.createdAt
      })),
      dateCreated: record.createdAt,
      dateModified: record.updatedAt,
      userCreated: record.createdBy,
      userModified: record.updatedBy
    };
  }
}