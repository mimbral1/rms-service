import { Router } from 'express';

import { authMiddleware } from '../../../shared/middlewares/auth.middleware.js';
import { validate } from '../../../shared/middlewares/validate.middleware.js';

import { flowController } from './flow.controller.js';
import {
  createFlowSchema,
  updateFlowSchema,
  getFlowSchema,
  listFlowsSchema
} from './flow.schemas.js';

export const flowRoutes = Router();

flowRoutes.use(authMiddleware);

flowRoutes.get(
  '/',
  validate(listFlowsSchema),
  flowController.list.bind(flowController)
);

flowRoutes.post(
  '/',
  validate(createFlowSchema),
  flowController.create.bind(flowController)
);

flowRoutes.get(
  '/:id',
  validate(getFlowSchema),
  flowController.get.bind(flowController)
);

flowRoutes.put(
  '/:id',
  validate(updateFlowSchema),
  flowController.update.bind(flowController)
);