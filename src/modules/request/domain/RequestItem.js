export class RequestItem {
  constructor({
    id,
    requestId,
    orderItemId,
    sku,
    productName = null,
    quantity,
    reason = null,
    condition = null,
    resolution = null,
    createdAt = null
  }) {
    this.id = id;
    this.requestId = requestId;
    this.orderItemId = orderItemId;
    this.sku = sku;
    this.productName = productName;
    this.quantity = quantity;
    this.reason = reason;
    this.condition = condition;
    this.resolution = resolution;
    this.createdAt = createdAt;
  }

  static create(data) {
    if (!data.orderItemId) throw new Error('orderItemId is required');
    if (!data.sku) throw new Error('sku is required');
    if (!data.quantity || Number(data.quantity) <= 0) {
      throw new Error('quantity must be greater than zero');
    }

    return new RequestItem(data);
  }
}