export class ListRequestsUseCase {
  constructor({ requestRepository }) {
    this.requestRepository = requestRepository;
  }

  async execute(params) {
    return this.requestRepository.list(params);
  }
}