import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';
import { ValidationError } from '../../../shared/errors/ValidationError.js';
import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { RequestStatusMachine } from '../domain/RequestStatusMachine.js';
import { RequestEventFactory } from '../domain/RequestEventFactory.js';

export class CancelRequestUseCase {
  constructor({
    requestRepository,
    outboxRepository
  }) {
    this.requestRepository = requestRepository;
    this.outboxRepository = outboxRepository;
  }

  async execute(id, input) {
    if (input.confirmCancelation !== true) {
      throw new ValidationError('confirmCancelation must be true');
    }

    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundError('Request not found', { id });
    }

    RequestStatusMachine.assertCanTransition(
      request.status,
      REQUEST_STATUS.CANCELLED
    );

    const updatedRequest = await this.requestRepository.updateStatus(id, {
      fromStatus: request.status,
      toStatus: REQUEST_STATUS.CANCELLED,
      action: 'cancel',
      comment: input.comment || input.motive || null,
      userId: input.userId || null
    });

    const event = RequestEventFactory.requestCancelled(updatedRequest);
    await this.outboxRepository.create(event);

    return updatedRequest;
  }
}