import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';

export class Request {
  constructor({
    id,
    flowId,
    orderId,
    csxCaseId = null,
    customerId = null,
    storeId = null,
    originalStoreId = null,
    status = REQUEST_STATUS.CREATED,
    reason = null,
    comment = null,
    creditNoteNumber = null,
    refundAmount = null,
    rmaId = null,
    items = [],
    createdAt = null,
    updatedAt = null,
    createdBy = null,
    updatedBy = null
  }) {
    this.id = id;
    this.flowId = flowId;
    this.orderId = orderId;
    this.csxCaseId = csxCaseId;
    this.customerId = customerId;
    this.storeId = storeId;
    this.originalStoreId = originalStoreId;
    this.status = status;
    this.reason = reason;
    this.comment = comment;
    this.creditNoteNumber = creditNoteNumber;
    this.refundAmount = refundAmount;
    this.rmaId = rmaId;
    this.items = items;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
  }

  static create(data, flow) {
    if (!data.flowId) throw new Error('flowId is required');
    if (!data.orderId) throw new Error('orderId is required');

    const initialStatus = flow?.requiresApproval
      ? REQUEST_STATUS.PENDING_APPROVAL
      : REQUEST_STATUS.APPROVED;

    return new Request({
      ...data,
      status: data.status || initialStatus
    });
  }

  approve() {
    this.status = REQUEST_STATUS.APPROVED;
  }

  reject() {
    this.status = REQUEST_STATUS.REJECTED;
  }

  cancel() {
    this.status = REQUEST_STATUS.CANCELLED;
  }

  markWaitingReturn() {
    this.status = REQUEST_STATUS.WAITING_RETURN;
  }

  markReturnReceived() {
    this.status = REQUEST_STATUS.RETURN_RECEIVED;
  }

  markReturnInspected() {
    this.status = REQUEST_STATUS.RETURN_INSPECTED;
  }

  markCreditNotePending() {
    this.status = REQUEST_STATUS.CREDIT_NOTE_PENDING;
  }

  markCreditNoteIssued(creditNoteNumber) {
    this.status = REQUEST_STATUS.CREDIT_NOTE_ISSUED;
    this.creditNoteNumber = creditNoteNumber;
  }

  markRefundPending() {
    this.status = REQUEST_STATUS.REFUND_PENDING;
  }

  markRefunded() {
    this.status = REQUEST_STATUS.REFUNDED;
  }

  markReplacementPending() {
    this.status = REQUEST_STATUS.REPLACEMENT_PENDING;
  }

  markReplacementCreated() {
    this.status = REQUEST_STATUS.REPLACEMENT_CREATED;
  }

  complete() {
    this.status = REQUEST_STATUS.COMPLETED;
  }

  fail() {
    this.status = REQUEST_STATUS.FAILED;
  }
}