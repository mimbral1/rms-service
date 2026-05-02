export class FlowRepository {
  async create(data) {
    throw new Error('FlowRepository.create must be implemented');
  }

  async update(id, data) {
    throw new Error('FlowRepository.update must be implemented');
  }

  async findById(id) {
    throw new Error('FlowRepository.findById must be implemented');
  }

  async list(params) {
    throw new Error('FlowRepository.list must be implemented');
  }
}