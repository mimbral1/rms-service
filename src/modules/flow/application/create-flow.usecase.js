import { Flow } from '../domain/Flow.js';

export class CreateFlowUseCase {
  constructor({ flowRepository }) {
    this.flowRepository = flowRepository;
  }

  async execute(input) {
    const flow = Flow.create(input);

    return this.flowRepository.create({
      name: flow.name,
      method: flow.method,
      type: flow.type,
      requiresApproval: flow.requiresApproval,
      requiresPicking: flow.requiresPicking,
      requiresInvoice: flow.requiresInvoice,
      requiresCreditNote: flow.requiresCreditNote,
      allowStoreChange: flow.allowStoreChange,
      status: flow.status,
      createdBy: input.userId || null
    });
  }
}