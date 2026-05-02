import axios from 'axios';
import { services } from '../../../config/services.js';
import { env } from '../../../config/env.js';

export class TmsClient {
  constructor() {
    this.http = axios.create({
      baseURL: services.tms,
      timeout: 10000
    });
  }

  async createReturnPickup({ requestId, orderId, customerId, address, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, orderId, customerId, address, items, status: 'created' };
    }

    const { data } = await this.http.post('/returns/pickups', {
      requestId,
      orderId,
      customerId,
      address,
      items
    });

    return data;
  }

  async createReplacementDelivery({ requestId, orderId, customerId, address, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, orderId, customerId, address, items, status: 'created' };
    }

    const { data } = await this.http.post('/replacements/deliveries', {
      requestId,
      orderId,
      customerId,
      address,
      items
    });

    return data;
  }

  async getReturnPickupStatus(requestId) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, status: 'scheduled' };
    }

    const { data } = await this.http.get(`/returns/pickups/${requestId}`);
    return data;
  }
}
