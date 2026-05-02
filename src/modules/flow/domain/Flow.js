import { FLOW_METHOD, FLOW_STATUS, FLOW_TYPE } from '../../../shared/constants/flow-types.js';

export class Flow {
  constructor({
    id,
    name,
    method,
    type,
    actions = {},
    requiresApproval,
    requiresPicking,
    requiresInvoice,
    requiresCreditNote,
    allowStoreChange,
    status = FLOW_STATUS.ACTIVE,
    createdAt,
    updatedAt,
    createdBy,
    updatedBy
  }) {
    this.id = id;
    this.name = name;
    this.method = method;
    this.type = type;
    this.requiresApproval = actions.approve ?? requiresApproval ?? false;
    this.requiresPicking = actions.picking ?? requiresPicking ?? false;
    this.requiresInvoice = actions.invoice ?? requiresInvoice ?? false;
    this.requiresCreditNote = actions.creditNote ?? requiresCreditNote ?? false;
    this.allowStoreChange = actions.allowStoreChange ?? allowStoreChange ?? true;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.createdBy = createdBy;
    this.updatedBy = updatedBy;
  }

  static create(data) {
    const flow = new Flow(data);
    flow.validate();
    return flow;
  }

  validate() {
    if (!this.name) {
      throw new Error('Flow name is required');
    }

    if (!Object.values(FLOW_METHOD).includes(this.method)) {
      throw new Error(`Invalid flow method: ${this.method}`);
    }

    if (!Object.values(FLOW_TYPE).includes(this.type)) {
      throw new Error(`Invalid flow type: ${this.type}`);
    }

    if (!Object.values(FLOW_STATUS).includes(this.status)) {
      throw new Error(`Invalid flow status: ${this.status}`);
    }
  }

  isActive() {
    return this.status === FLOW_STATUS.ACTIVE;
  }
}
