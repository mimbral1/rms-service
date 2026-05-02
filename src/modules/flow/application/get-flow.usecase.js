import { NotFoundError } from '../../../shared/errors/NotFoundError.js';

export class GetFlowUseCase {
  constructor({ flowRepository }) {
    this.flowRepository = flowRepository;
  }

  async execute(id) {
    const flow = await this.flowRepository.findById(id);

    if (!flow) {
      throw new NotFoundError('Flow not found', { id });
    }

    return flow;
  }
}