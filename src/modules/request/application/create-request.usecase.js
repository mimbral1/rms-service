import { Request } from '../domain/Request.js';
import { RequestItem } from '../domain/RequestItem.js';
import { RequestEventFactory } from '../domain/RequestEventFactory.js';

export class CreateRequestUseCase {
  constructor({
    requestRepository,
    flowRepository,
    outboxRepository,
    omsClient,
    csxClient
  }) {
    this.requestRepository = requestRepository;
    this.flowRepository = flowRepository;
    this.outboxRepository = outboxRepository;
    this.omsClient = omsClient;
    this.csxClient = csxClient;
  }

  async execute(input) {
    const flow = await this.flowRepository.findById(input.flowId);

    if (!flow) {
      throw new Error('Flow not found');
    }

    const order = await this.omsClient.getOrderById(input.orderId);

    if (!order) {
      throw new Error('Order not found in OMS');
    }

    const request = Request.create(input, flow);

    const items = (input.items || []).map(item =>
      RequestItem.create({
        orderItemId: item.orderItemId,
        sku: item.sku,
        productName: item.productName,
        quantity: item.quantity,
        reason: item.reason,
        condition: item.condition,
        resolution: item.resolution
      })
    );

    const createdRequest = await this.requestRepository.create({
      ...request,
      items,
      createdBy: input.userId || null
    });

    const event = RequestEventFactory.requestCreated(createdRequest);
    await this.outboxRepository.create(event);

    if (input.csxCaseId) {
      await this.csxClient.attachRmsRequest({
        csxCaseId: input.csxCaseId,
        rmsRequestId: createdRequest.id,
        status: createdRequest.status
      });
    }

    return createdRequest;
  }
}