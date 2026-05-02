export class RequestRepository {
  async create(data) {
    throw new Error('RequestRepository.create must be implemented');
  }

  async replace(id, data) {
    throw new Error('RequestRepository.replace must be implemented');
  }

  async findById(id) {
    throw new Error('RequestRepository.findById must be implemented');
  }

  async list(params) {
    throw new Error('RequestRepository.list must be implemented');
  }

  async updateStatus(id, data) {
    throw new Error('RequestRepository.updateStatus must be implemented');
  }

  async addHistory(data) {
    throw new Error('RequestRepository.addHistory must be implemented');
  }
}