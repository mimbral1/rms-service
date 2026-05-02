import { z } from 'zod';
import { FLOW_METHOD, FLOW_STATUS, FLOW_TYPE } from '../../../shared/constants/flow-types.js';

const flowBodySchema = z.object({
  name: z.string().min(1),
  method: z.nativeEnum(FLOW_METHOD),
  type: z.nativeEnum(FLOW_TYPE),
  actions: z.object({
    approve: z.boolean().default(false),
    picking: z.boolean().default(false),
    invoice: z.boolean().default(false),
    creditNote: z.boolean().default(false),
    allowStoreChange: z.boolean().default(true)
  }).optional(),
  status: z.nativeEnum(FLOW_STATUS).default(FLOW_STATUS.ACTIVE)
});

export const createFlowSchema = z.object({
  body: flowBodySchema,
  params: z.object({}).optional(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const updateFlowSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: flowBodySchema.partial(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const getFlowSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.any().optional(),
  query: z.object({}).optional(),
  headers: z.any().optional()
});

export const listFlowsSchema = z.object({
  query: z.object({
    sortBy: z.string().optional(),
    sortDirection: z.enum(['asc', 'desc']).optional(),
    filters: z.any().optional()
  }).optional(),
  body: z.any().optional(),
  params: z.object({}).optional(),
  headers: z.any().optional()
});