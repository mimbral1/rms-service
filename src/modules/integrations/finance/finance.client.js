import axios from 'axios';
import { services } from '../../../config/services.js';
import { env } from '../../../config/env.js';

export class FinanceClient {
  constructor() {
    this.http = axios.create({
      baseURL: services.finance,
      timeout: 15000
    });
  }

  async requestCreditNote({ requestId, orderId, items, reason }) {
    if (env.USE_MOCK_CLIENTS) {
      return {
        requestId,
        orderId,
        items,
        reason,
        creditNoteNumber: `mock-nc-${requestId}`
      };
    }

    const { data } = await this.http.post('/credit-notes', {
      source: 'rms-service',
      requestId,
      orderId,
      items,
      reason
    });

    return data;
  }

  async requestRefund({ requestId, orderId, creditNoteNumber, rmaId, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return {
        requestId,
        orderId,
        creditNoteNumber,
        rmaId,
        items,
        status: 'requested'
      };
    }

    const { data } = await this.http.post('/refunds', {
      source: 'rms-service',
      requestId,
      orderId,
      creditNoteNumber,
      rmaId,
      items
    });

    return data;
  }

  async getCreditNoteStatus(requestId) {
    if (env.USE_MOCK_CLIENTS) {
      return {
        requestId,
        status: 'issued',
        creditNoteNumber: `mock-nc-${requestId}`
      };
    }

    const { data } = await this.http.get(`/credit-notes/by-request/${requestId}`);
    return data;
  }

  async getRefundStatus(requestId) {
    if (env.USE_MOCK_CLIENTS) {
      return {
        requestId,
        status: 'completed'
      };
    }

    const { data } = await this.http.get(`/refunds/by-request/${requestId}`);
    return data;
  }
}
