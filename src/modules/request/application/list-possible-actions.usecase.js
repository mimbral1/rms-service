import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { RequestStatusMachine } from '../domain/RequestStatusMachine.js';

export class ListPossibleActionsUseCase {
  constructor({
    requestRepository,
    flowRepository,
    actionResolver
  }) {
    this.requestRepository = requestRepository;
    this.flowRepository = flowRepository;
    this.actionResolver = actionResolver;
  }

  async execute(id) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundError('Request not found', { id });
    }

    const flow = await this.flowRepository.findById(request.flowId);
    const nextStatuses = RequestStatusMachine.nextStatuses(request.status);

    return this.actionResolver.resolve({
      request,
      flow,
      nextStatuses
    });
  }
}