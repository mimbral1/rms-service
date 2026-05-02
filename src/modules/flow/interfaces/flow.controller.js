import { FlowSqlRepository } from '../infrastructure/flow.sql.repository.js';

import { CreateFlowUseCase } from '../application/create-flow.usecase.js';
import { UpdateFlowUseCase } from '../application/update-flow.usecase.js';
import { GetFlowUseCase } from '../application/get-flow.usecase.js';
import { ListFlowsUseCase } from '../application/list-flows.usecase.js';

const flowRepository = new FlowSqlRepository();

const createFlowUseCase = new CreateFlowUseCase({ flowRepository });
const updateFlowUseCase = new UpdateFlowUseCase({ flowRepository });
const getFlowUseCase = new GetFlowUseCase({ flowRepository });
const listFlowsUseCase = new ListFlowsUseCase({ flowRepository });

function compactUndefined(input) {
  return Object.fromEntries(
    Object.entries(input).filter(([, value]) => value !== undefined)
  );
}

function normalizeFlowBody(body, userId) {
  return compactUndefined({
    name: body.name,
    method: body.method,
    type: body.type,
    requiresApproval: body.actions?.approve ?? body.requiresApproval,
    requiresPicking: body.actions?.picking ?? body.requiresPicking,
    requiresInvoice: body.actions?.invoice ?? body.requiresInvoice,
    requiresCreditNote: body.actions?.creditNote ?? body.requiresCreditNote,
    allowStoreChange: body.actions?.allowStoreChange ?? body.allowStoreChange,
    status: body.status,
    userId
  });
}

export class FlowController {
  async create(req, res, next) {
    try {
      const userId = req.headers['x-user-id'] || null;
      const input = normalizeFlowBody(req.body, userId);

      const flow = await createFlowUseCase.execute(input);

      res.status(200).json({
        id: flow.id
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const userId = req.headers['x-user-id'] || null;
      const input = normalizeFlowBody(req.body, userId);

      const flow = await updateFlowUseCase.execute(req.params.id, input);

      res.status(200).json({
        id: flow.id
      });
    } catch (error) {
      next(error);
    }
  }

  async get(req, res, next) {
    try {
      const flow = await getFlowUseCase.execute(req.params.id);

      res.status(200).json(flow);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const result = await listFlowsUseCase.execute({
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
}

export const flowController = new FlowController();