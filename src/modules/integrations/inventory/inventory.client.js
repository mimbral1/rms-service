import axios from 'axios';
import { services } from '../../../config/services.js';
import { env } from '../../../config/env.js';

export class InventoryClient {
  constructor() {
    this.http = axios.create({
      baseURL: services.inventory,
      timeout: 10000
    });
  }

  async registerReturnIntent({ requestId, orderId, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, orderId, items, status: 'registered' };
    }

    const { data } = await this.http.post('/returns/intents', {
      requestId,
      orderId,
      items
    });

    return data;
  }

  async receiveReturnedStock({ requestId, orderId, storeId, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, orderId, storeId, items, status: 'received' };
    }

    const { data } = await this.http.post('/returns/receive-stock', {
      requestId,
      orderId,
      storeId,
      items
    });

    return data;
  }

  async moveReturnedStockToQuarantine({ requestId, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, items, status: 'quarantine' };
    }

    const { data } = await this.http.post('/returns/quarantine', {
      requestId,
      items
    });

    return data;
  }

  async releaseReturnedStock({ requestId, items }) {
    if (env.USE_MOCK_CLIENTS) {
      return { requestId, items, status: 'released' };
    }

    const { data } = await this.http.post('/returns/release-stock', {
      requestId,
      items
    });

    return data;
  }
}
