import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { CreateOutboxEventUseCase } from '../../outbox/application/create-outbox-event.usecase.js';
import { RequestEventFactory } from '../domain/RequestEventFactory.js';
import { RequestStatusMachine } from '../domain/RequestStatusMachine.js';

export class TransitionRequestUseCase {
  constructor({ requestRepository, outboxRepository }) {
    this.requestRepository = requestRepository;
    this.outbox = new CreateOutboxEventUseCase(outboxRepository);
  }

  async execute(id, action, input) {
    const current = await this.requestRepository.findById(id);
    if (!current) throw new NotFoundError('Request not found', { id });

    const toStatus = RequestStatusMachine.transition(current.status, action);

    const request = await this.requestRepository.updateStatus(id, {
      fromStatus: current.status,
      toStatus,
      action,
      comment: input.comment,
      userId: input.userId,
      extra: input.extra
    });
    await this.outbox.execute(RequestEventFactory.fromRequest(action, request));
    return request;
  }
}
