import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';
import { NotFoundError } from '../../../shared/errors/NotFoundError.js';
import { ValidationError } from '../../../shared/errors/ValidationError.js';
import { RequestStatusMachine } from '../domain/RequestStatusMachine.js';
import { RequestEventFactory } from '../domain/RequestEventFactory.js';

export class RefundItemsUseCase {
  constructor({
    requestRepository,
    requestItemRepository,
    outboxRepository,
    financeClient,
    inventoryClient
  }) {
    this.requestRepository = requestRepository;
    this.requestItemRepository = requestItemRepository;
    this.outboxRepository = outboxRepository;
    this.financeClient = financeClient;
    this.inventoryClient = inventoryClient;
  }

  async execute(id, input) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundError('Request not found', { id });
    }

    if (!input.items?.length) {
      throw new ValidationError('items are required');
    }

    RequestStatusMachine.assertCanTransition(
      request.status,
      REQUEST_STATUS.REFUND_PENDING
    );

    await this.requestItemRepository.markItemsAsRefunded({
      requestId: id,
      items: input.items
    });

    const updatedRequest = await this.requestRepository.updateStatus(id, {
      fromStatus: request.status,
      toStatus: REQUEST_STATUS.REFUND_PENDING,
      action: 'refund_items',
      comment: input.comment || null,
      userId: input.userId || null,
      creditNoteNumber: input.creditNoteNumber || null,
      rmaId: input.rmaId || null
    });

    await this.financeClient.requestRefund({
      requestId: id,
      orderId: updatedRequest.orderId,
      creditNoteNumber: input.creditNoteNumber,
      rmaId: input.rmaId,
      items: input.items
    });

    await this.inventoryClient.registerReturnIntent({
      requestId: id,
      orderId: updatedRequest.orderId,
      items: input.items
    });

    const event = RequestEventFactory.refundRequested(updatedRequest);
    await this.outboxRepository.create(event);

    return updatedRequest;
  }
}