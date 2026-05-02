import { Router } from 'express';

import { authMiddleware } from '../../../shared/middlewares/auth.middleware.js';
import { validate } from '../../../shared/middlewares/validate.middleware.js';

import { requestController } from './request.controller.js';

import {
  createRequestSchema,
  replaceRequestSchema,
  getRequestSchema,
  listRequestsSchema,
  approveRequestSchema,
  rejectRequestSchema,
  cancelRequestSchema,
  refundItemsSchema,
  listPossibleActionsSchema,
  getRequestOrderItemsSchema
} from './request.schemas.js';

export const requestRoutes = Router();

requestRoutes.use(authMiddleware);

requestRoutes.get(
  '/order-item/schema',
  validate(getRequestOrderItemsSchema),
  requestController.getRequestOrderItems.bind(requestController)
);

requestRoutes.get(
  '/',
  validate(listRequestsSchema),
  requestController.list.bind(requestController)
);

requestRoutes.post(
  '/',
  validate(createRequestSchema),
  requestController.create.bind(requestController)
);

requestRoutes.get(
  '/:id/action',
  validate(listPossibleActionsSchema),
  requestController.listPossibleActions.bind(requestController)
);

requestRoutes.post(
  '/:id/approve',
  validate(approveRequestSchema),
  requestController.approve.bind(requestController)
);

requestRoutes.post(
  '/:id/reject',
  validate(rejectRequestSchema),
  requestController.reject.bind(requestController)
);

requestRoutes.post(
  '/:id/cancel',
  validate(cancelRequestSchema),
  requestController.cancel.bind(requestController)
);

requestRoutes.post(
  '/:id/refund-items',
  validate(refundItemsSchema),
  requestController.refundItems.bind(requestController)
);

requestRoutes.get(
  '/:id',
  validate(getRequestSchema),
  requestController.get.bind(requestController)
);

requestRoutes.put(
  '/:id',
  validate(replaceRequestSchema),
  requestController.replace.bind(requestController)
);