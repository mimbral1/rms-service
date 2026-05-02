import { RequestSqlRepository } from '../infrastructure/request.sql.repository.js';
import { RequestItemSqlRepository } from '../infrastructure/request-item.sql.repository.js';
import { RequestActionResolver } from '../infrastructure/request-action.resolver.js';

import { FlowSqlRepository } from '../../flow/infrastructure/flow.sql.repository.js';
import { OutboxSqlRepository } from '../../outbox/infrastructure/outbox.sql.repository.js';

import { OmsClient } from '../../integrations/oms/oms.client.js';
import { CsxClient } from '../../integrations/csx/csx.client.js';
import { FinanceClient } from '../../integrations/finance/finance.client.js';
import { InventoryClient } from '../../integrations/inventory/inventory.client.js';

import { CreateRequestUseCase } from '../application/create-request.usecase.js';
import { ReplaceRequestUseCase } from '../application/replace-request.usecase.js';
import { GetRequestUseCase } from '../application/get-request.usecase.js';
import { ListRequestsUseCase } from '../application/list-requests.usecase.js';
import { ApproveRequestUseCase } from '../application/approve-request.usecase.js';
import { RejectRequestUseCase } from '../application/reject-request.usecase.js';
import { CancelRequestUseCase } from '../application/cancel-request.usecase.js';
import { RefundItemsUseCase } from '../application/refund-items.usecase.js';
import { ListPossibleActionsUseCase } from '../application/list-possible-actions.usecase.js';
import { GetRequestOrderItemsUseCase } from '../application/get-request-order-items.usecase.js';

const requestRepository = new RequestSqlRepository();
const requestItemRepository = new RequestItemSqlRepository();
const flowRepository = new FlowSqlRepository();
const outboxRepository = new OutboxSqlRepository();
const actionResolver = new RequestActionResolver();

const omsClient = new OmsClient();
const csxClient = new CsxClient();
const financeClient = new FinanceClient();
const inventoryClient = new InventoryClient();

const createRequestUseCase = new CreateRequestUseCase({
  requestRepository,
  flowRepository,
  outboxRepository,
  omsClient,
  csxClient
});

const replaceRequestUseCase = new ReplaceRequestUseCase({
  requestRepository
});

const getRequestUseCase = new GetRequestUseCase({
  requestRepository
});

const listRequestsUseCase = new ListRequestsUseCase({
  requestRepository
});

const approveRequestUseCase = new ApproveRequestUseCase({
  requestRepository,
  flowRepository,
  outboxRepository
});

const rejectRequestUseCase = new RejectRequestUseCase({
  requestRepository,
  outboxRepository
});

const cancelRequestUseCase = new CancelRequestUseCase({
  requestRepository,
  outboxRepository
});

const refundItemsUseCase = new RefundItemsUseCase({
  requestRepository,
  requestItemRepository,
  outboxRepository,
  financeClient,
  inventoryClient
});

const listPossibleActionsUseCase = new ListPossibleActionsUseCase({
  requestRepository,
  flowRepository,
  actionResolver
});

const getRequestOrderItemsUseCase = new GetRequestOrderItemsUseCase({
  omsClient
});

function getUserId(req) {
  return req.headers['x-user-id'] || null;
}

export class RequestController {
  async create(req, res, next) {
    try {
      const request = await createRequestUseCase.execute({
        ...req.body,
        userId: getUserId(req)
      });

      res.status(200).json({
        id: request.id
      });
    } catch (error) {
      next(error);
    }
  }

  async replace(req, res, next) {
    try {
      const request = await replaceRequestUseCase.execute(req.params.id, {
        ...req.body,
        userId: getUserId(req)
      });

      res.status(200).json({
        id: request.id
      });
    } catch (error) {
      next(error);
    }
  }

  async get(req, res, next) {
    try {
      const request = await getRequestUseCase.execute(req.params.id);

      res.status(200).json(request);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const result = await listRequestsUseCase.execute({
        headers: req.headers,
        filters: req.query.filters || {},
        sortBy: req.query.sortBy,
        sortDirection: req.query.sortDirection || 'desc'
      });

      res.setHeader('x-janis-total', result.total);
      res.status(200).json(result.items);
    } catch (error) {
      next(error);
    }
  }

  async approve(req, res, next) {
    try {
      await approveRequestUseCase.execute(req.params.id, {
        ...(req.body || {}),
        userId: getUserId(req)
      });

      res.status(200).json({});
    } catch (error) {
      next(error);
    }
  }

  async reject(req, res, next) {
    try {
      await rejectRequestUseCase.execute(req.params.id, {
        ...req.body,
        userId: getUserId(req)
      });

      res.status(200).json({});
    } catch (error) {
      next(error);
    }
  }

  async cancel(req, res, next) {
    try {
      await cancelRequestUseCase.execute(req.params.id, {
        ...req.body,
        userId: getUserId(req)
      });

      res.status(200).json({});
    } catch (error) {
      next(error);
    }
  }

  async refundItems(req, res, next) {
    try {
      await refundItemsUseCase.execute(req.params.id, {
        ...req.body,
        userId: getUserId(req)
      });

      res.status(200).json({});
    } catch (error) {
      next(error);
    }
  }

  async listPossibleActions(req, res, next) {
    try {
      const actions = await listPossibleActionsUseCase.execute(req.params.id);

      res.status(200).json(actions);
    } catch (error) {
      next(error);
    }
  }

  async getRequestOrderItems(req, res, next) {
    try {
      const orderId = req.query.orderId || req.query.filters?.order;

      const schema = await getRequestOrderItemsUseCase.execute({
        orderId
      });

      res.status(200).json(schema);
    } catch (error) {
      next(error);
    }
  }
}

export const requestController = new RequestController();
