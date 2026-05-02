import { z } from 'zod';
import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';

const requestItemSchema = z.object({
  orderItemId: z.string().min(1),
  sku: z.string().min(1),
  productName: z.string().optional(),
  quantity: z.coerce.number().positive(),
  reason: z.string().optional(),
  condition: z.string().optional(),
  resolution: z.string().optional()
});

const createRequestBodySchema = z.object({
  flowId: z.string().min(1),
  orderId: z.string().min(1),
  csxCaseId: z.string().optional(),
  customerId: z.string().optional(),
  storeId: z.string().optional(),
  originalStoreId: z.string().optional(),
  reason: z.string().optional(),
  comment: z.string().optional(),
  refundAmount: z.coerce.number().optional(),
  rmaId: z.string().optional(),
  items: z.array(requestItemSchema).optional()
});

const replaceRequestBodySchema = z.object({
  flowId: z.string().optional(),
  orderId: z.string().optional(),
  csxCaseId: z.string().optional(),
  customerId: z.string().optional(),
  storeId: z.string().optional(),
  originalStoreId: z.string().optional(),
  status: z.nativeEnum(REQUEST_STATUS).optional(),
  reason: z.string().optional(),
  comment: z.string().optional(),
  creditNoteNumber: z.string().optional(),
  refundAmount: z.coerce.number().optional(),
  rmaId: z.string().optional()
});

export const createRequestSchema = z.object({
  body: createRequestBodySchema,
  params: z.object({}).optional(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const replaceRequestSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: replaceRequestBodySchema,
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const getRequestSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.any().optional(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const listRequestsSchema = z.object({
  query: z.object({
    sortBy: z.string().optional(),
    sortDirection: z.enum(['asc', 'desc']).optional(),
    filters: z.any().optional()
  }).optional(),
  body: z.any().optional(),
  params: z.object({}).optional(),
  headers: z.any().optional()
});

export const approveRequestSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    comment: z.string().optional()
  }).optional(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const rejectRequestSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    comment: z.string().optional()
  }),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const cancelRequestSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    confirmCancelation: z.literal(true),
    motive: z.string().optional(),
    comment: z.string().optional()
  }),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const refundItemsSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    items: z.array(z.object({
      id: z.string().min(1),
      quantity: z.coerce.number().positive()
    })).min(1),
    creditNoteNumber: z.string().optional(),
    rmaId: z.string().optional(),
    comment: z.string().optional()
  }),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const listPossibleActionsSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.any().optional(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const getRequestOrderItemsSchema = z.object({
  query: z.object({
    orderId: z.string().optional(),
    filters: z.any().optional()
  }),
  body: z.any().optional(),
  params: z.object({}).optional(),
  headers: z.any().optional()
});
