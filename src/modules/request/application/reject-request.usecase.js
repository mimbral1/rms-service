import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';
import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { RequestStatusMachine } from '../domain/RequestStatusMachine.js';
import { RequestEventFactory } from '../domain/RequestEventFactory.js';

export class RejectRequestUseCase {
  constructor({
    requestRepository,
    outboxRepository
  }) {
    this.requestRepository = requestRepository;
    this.outboxRepository = outboxRepository;
  }

  async execute(id, input) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundError('Request not found', { id });
    }

    RequestStatusMachine.assertCanTransition(
      request.status,
      REQUEST_STATUS.REJECTED
    );

    const updatedRequest = await this.requestRepository.updateStatus(id, {
      fromStatus: request.status,
      toStatus: REQUEST_STATUS.REJECTED,
      action: 'reject',
      comment: input.comment || null,
      userId: input.userId || null
    });

    const event = RequestEventFactory.requestRejected(updatedRequest);
    await this.outboxRepository.create(event);

    return updatedRequest;
  }
}