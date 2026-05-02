import { ValidationError } from '../../../shared/errors/ValidationError.js';

export class GetRequestOrderItemsUseCase {
  constructor({ omsClient }) {
    this.omsClient = omsClient;
  }

  async execute({ orderId }) {
    if (!orderId) {
      throw new ValidationError('orderId is required');
    }

    const order = await this.omsClient.getOrderById(orderId);

    if (!order) {
      return {
        name: 'items',
        component: 'EmptyState',
        componentAttributes: {
          message: 'Order not found'
        }
      };
    }

    const items = order.items || [];

    return {
      name: 'items',
      component: 'RequestOrderItemsSelector',
      componentAttributes: {
        orderId,
        items: items.map(item => ({
          orderItemId: item.id,
          sku: item.sku,
          productName: item.productName || item.name,
          quantity: item.quantity,
          availableQuantityToReturn: item.availableQuantityToReturn ?? item.quantity
        }))
      }
    };
  }
}