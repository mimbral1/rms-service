import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { Flow } from '../domain/Flow.js';

export class UpdateFlowUseCase {
  constructor({ flowRepository }) {
    this.flowRepository = flowRepository;
  }

  async execute(id, input) {
    const currentFlow = await this.flowRepository.findById(id);

    if (!currentFlow) {
      throw new NotFoundError('Flow not found', { id });
    }

    const cleanInput = Object.fromEntries(
      Object.entries(input).filter(([, value]) => value !== undefined)
    );

    const nextFlow = Flow.create({
      ...currentFlow,
      ...cleanInput,
      id
    });

    return this.flowRepository.update(id, {
      name: nextFlow.name,
      method: nextFlow.method,
      type: nextFlow.type,
      requiresApproval: nextFlow.requiresApproval,
      requiresPicking: nextFlow.requiresPicking,
      requiresInvoice: nextFlow.requiresInvoice,
      requiresCreditNote: nextFlow.requiresCreditNote,
      allowStoreChange: nextFlow.allowStoreChange,
      status: nextFlow.status,
      updatedBy: input.userId || null
    });
  }
}