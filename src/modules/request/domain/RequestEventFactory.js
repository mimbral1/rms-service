import { EVENT_TOPICS } from '../../../shared/constants/event-topics.js';

export class RequestEventFactory {
  static requestCreated(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_REQUEST_CREATED,
      eventName: 'RmsRequestCreated',
      request
    });
  }

  static requestApproved(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_REQUEST_APPROVED,
      eventName: 'RmsRequestApproved',
      request
    });
  }

  static requestRejected(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_REQUEST_REJECTED,
      eventName: 'RmsRequestRejected',
      request
    });
  }

  static requestCancelled(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_REQUEST_CANCELLED,
      eventName: 'RmsRequestCancelled',
      request
    });
  }

  static creditNoteRequested(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_CREDIT_NOTE_REQUESTED,
      eventName: 'RmsCreditNoteRequested',
      request
    });
  }

  static refundRequested(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_REFUND_REQUESTED,
      eventName: 'RmsRefundRequested',
      request
    });
  }

  static replacementRequested(request) {
    return this.build({
      topic: EVENT_TOPICS.RMS_REPLACEMENT_REQUESTED,
      eventName: 'RmsReplacementRequested',
      request
    });
  }

  static fromRequest(action, request) {
    const factories = {
      create: () => this.requestCreated(request),
      approve: () => this.requestApproved(request),
      reject: () => this.requestRejected(request),
      cancel: () => this.requestCancelled(request),
      'request-credit-note': () => this.creditNoteRequested(request),
      'refund-items': () => this.refundRequested(request),
      'create-replacement': () => this.replacementRequested(request)
    };

    return factories[action]?.() || this.build({
      topic: EVENT_TOPICS.RMS_REQUEST_COMPLETED,
      eventName: 'RmsRequestUpdated',
      request
    });
  }

  static build({ topic, eventName, request }) {
    return {
      aggregateId: request.id,
      aggregateType: 'rms_request',
      topic,
      eventName,
      payload: {
        eventName,
        requestId: request.id,
        flowId: request.flowId,
        orderId: request.orderId,
        csxCaseId: request.csxCaseId,
        customerId: request.customerId,
        storeId: request.storeId,
        status: request.status,
        creditNoteNumber: request.creditNoteNumber || null,
        refundAmount: request.refundAmount || null,
        rmaId: request.rmaId || null,
        occurredAt: new Date().toISOString()
      }
    };
  }
}