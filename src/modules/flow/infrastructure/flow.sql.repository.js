import { prisma } from '../../../config/database.js';
import { getPagination } from '../../../shared/utils/pagination.js';

export class FlowSqlRepository {
  async create(data) {
    const flow = await prisma.rmsFlow.create({
      data: {
        name: data.name,
        method: data.method,
        type: data.type,
        requiresApproval: data.requiresApproval,
        requiresPicking: data.requiresPicking,
        requiresInvoice: data.requiresInvoice,
        requiresCreditNote: data.requiresCreditNote,
        allowStoreChange: data.allowStoreChange,
        status: data.status,
        createdBy: data.createdBy
      }
    });

    return this.toDomain(flow);
  }

  async update(id, data) {
    const flow = await prisma.rmsFlow.update({
      where: { id },
      data: {
        name: data.name,
        method: data.method,
        type: data.type,
        requiresApproval: data.requiresApproval,
        requiresPicking: data.requiresPicking,
        requiresInvoice: data.requiresInvoice,
        requiresCreditNote: data.requiresCreditNote,
        allowStoreChange: data.allowStoreChange,
        status: data.status,
        updatedBy: data.updatedBy
      }
    });

    return this.toDomain(flow);
  }

  async findById(id) {
    const flow = await prisma.rmsFlow.findUnique({
      where: { id }
    });

    return flow ? this.toDomain(flow) : null;
  }

  async list({ headers = {}, filters = {}, sortBy = 'createdAt', sortDirection = 'desc' }) {
    const pagination = getPagination(headers);

    const where = {};

    if (filters.id) where.id = filters.id;
    if (filters.name) where.name = { contains: filters.name };
    if (filters.status) where.status = filters.status;
    if (filters.method) where.method = filters.method;
    if (filters.type) where.type = filters.type;

    const [items, total] = await Promise.all([
      prisma.rmsFlow.findMany({
        where,
        skip: pagination.skip,
        take: pagination.take,
        orderBy: {
          [this.mapSortBy(sortBy)]: sortDirection
        }
      }),
      prisma.rmsFlow.count({ where })
    ]);

    return {
      items: items.map(item => this.toDomain(item)),
      total,
      page: pagination.page,
      pageSize: pagination.pageSize
    };
  }

  mapSortBy(sortBy) {
    const allowed = {
      name: 'name',
      status: 'status',
      dateCreated: 'createdAt',
      dateModified: 'updatedAt',
      createdAt: 'createdAt',
      updatedAt: 'updatedAt'
    };

    return allowed[sortBy] || 'createdAt';
  }

  toDomain(record) {
    return {
      id: record.id,
      name: record.name,
      method: record.method,
      type: record.type,
      actions: {
        approve: record.requiresApproval,
        picking: record.requiresPicking,
        invoice: record.requiresInvoice,
        creditNote: record.requiresCreditNote,
        allowStoreChange: record.allowStoreChange
      },
      requiresApproval: record.requiresApproval,
      requiresPicking: record.requiresPicking,
      requiresInvoice: record.requiresInvoice,
      requiresCreditNote: record.requiresCreditNote,
      allowStoreChange: record.allowStoreChange,
      status: record.status,
      dateCreated: record.createdAt,
      dateModified: record.updatedAt,
      userCreated: record.createdBy,
      userModified: record.updatedBy
    };
  }
}