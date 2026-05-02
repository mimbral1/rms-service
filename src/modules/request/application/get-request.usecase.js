import { NotFoundError } from '../../../shared/errors/NotFoundError.js';

export class GetRequestUseCase {
  constructor({ requestRepository }) {
    this.requestRepository = requestRepository;
  }

  async execute(id) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundError('Request not found', { id });
    }

    return request;
  }
}