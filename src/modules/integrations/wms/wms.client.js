import axios from 'axios';
import { services } from '../../../config/services.js';
import { env } from '../../../config/env.js';

export class WmsClient {
  constructor() {
    this.http = axios.create({
      baseURL: services.wms,
      timeout: 10000
    });
  }

  async createReturnReceptionTask({ requestId, orderId, storeId, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, orderId, storeId, items, status: 'created' };
    }

    const { data } = await this.http.post('/returns/reception-tasks', {
      requestId,
      orderId,
      storeId,
      items
    });

    return data;
  }

  async getReturnReceptionStatus(requestId) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, status: 'received' };
    }

    const { data } = await this.http.get(`/returns/reception-tasks/${requestId}`);
    return data;
  }
}
