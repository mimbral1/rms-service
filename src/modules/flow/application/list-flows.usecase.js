export class ListFlowsUseCase {
  constructor({ flowRepository }) {
    this.flowRepository = flowRepository;
  }

  async execute(params) {
    return this.flowRepository.list(params);
  }
}