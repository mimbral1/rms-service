import axios from 'axios';
import { services } from '../../../config/services.js';
import { env } from '../../../config/env.js';

export class OmsClient {
  constructor() {
    this.http = axios.create({
      baseURL: services.oms,
      timeout: 10000
    });
  }

  async getOrderById(orderId) {
    if (env.USE_MOCK_CLIENTS) {
      return {
        id: orderId,
        status: 'delivered',
        customerId: 'mock-customer',
        items: [
          {
            id: 'ORDER_ITEM_001',
            sku: 'SKU-001',
            productName: 'Producto de prueba',
            quantity: 1,
            availableQuantityToReturn: 1
          }
        ]
      };
    }

    const { data } = await this.http.get(`/orders/${orderId}`);
    return data;
  }

  async updateOrderPostSaleStatus({ orderId, rmsRequestId, status }) {
    if (env.USE_MOCK_CLIENTS) {
      return { orderId, rmsRequestId, status };
    }

    const { data } = await this.http.patch(`/orders/${orderId}/post-sale-status`, {
      rmsRequestId,
      status
    });

    return data;
  }

  async createReplacementOrder(payload) {
    if (env.USE_MOCK_CLIENTS) {
      return {
        id: `replacement-${payload.requestId}`,
        ...payload
      };
    }

    const { data } = await this.http.post('/orders/replacements', payload);
    return data;
  }
}
