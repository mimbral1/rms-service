import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';
import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { RequestStatusMachine } from '../domain/RequestStatusMachine.js';
import { RequestEventFactory } from '../domain/RequestEventFactory.js';

export class ApproveRequestUseCase {
  constructor({
    requestRepository,
    flowRepository,
    outboxRepository
  }) {
    this.requestRepository = requestRepository;
    this.flowRepository = flowRepository;
    this.outboxRepository = outboxRepository;
  }

  async execute(id, input) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundError('Request not found', { id });
    }

    RequestStatusMachine.assertCanTransition(
      request.status,
      REQUEST_STATUS.APPROVED
    );

    const updatedRequest = await this.requestRepository.updateStatus(id, {
      fromStatus: request.status,
      toStatus: REQUEST_STATUS.APPROVED,
      action: 'approve',
      comment: input.comment || null,
      userId: input.userId || null
    });

    const event = RequestEventFactory.requestApproved(updatedRequest);
    await this.outboxRepository.create(event);

    const flow = await this.flowRepository.findById(updatedRequest.flowId);

    if (flow?.requiresCreditNote) {
      const creditNoteEvent = RequestEventFactory.creditNoteRequested(updatedRequest);
      await this.outboxRepository.create(creditNoteEvent);
    }

    if (flow?.requiresPicking) {
      const replacementEvent = RequestEventFactory.replacementRequested(updatedRequest);
      await this.outboxRepository.create(replacementEvent);
    }

    return updatedRequest;
  }
}