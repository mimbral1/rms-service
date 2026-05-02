import { NotFoundError } from '../../../shared/errors/NotFoundError.js';

export class ReplaceRequestUseCase {
  constructor({ requestRepository }) {
    this.requestRepository = requestRepository;
  }

  async execute(id, input) {
    const currentRequest = await this.requestRepository.findById(id);

    if (!currentRequest) {
      throw new NotFoundError('Request not found', { id });
    }

    return this.requestRepository.replace(id, {
      flowId: input.flowId ?? currentRequest.flowId,
      orderId: input.orderId ?? currentRequest.orderId,
      csxCaseId: input.csxCaseId ?? currentRequest.csxCaseId,
      customerId: input.customerId ?? currentRequest.customerId,
      storeId: input.storeId ?? currentRequest.storeId,
      originalStoreId: input.originalStoreId ?? currentRequest.originalStoreId,
      status: input.status ?? currentRequest.status,
      reason: input.reason ?? currentRequest.reason,
      comment: input.comment ?? currentRequest.comment,
      creditNoteNumber: input.creditNoteNumber ?? currentRequest.creditNoteNumber,
      refundAmount: input.refundAmount ?? currentRequest.refundAmount,
      rmaId: input.rmaId ?? currentRequest.rmaId,
      updatedBy: input.userId || null
    });
  }
}