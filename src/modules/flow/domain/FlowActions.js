export class FlowActions {
  constructor({
    approve = false,
    picking = false,
    invoice = false,
    creditNote = false,
    allowStoreChange = true
  } = {}) {
    this.approve = approve;
    this.picking = picking;
    this.invoice = invoice;
    this.creditNote = creditNote;
    this.allowStoreChange = allowStoreChange;
  }

  static fromFlow(flow) {
    return new FlowActions({
      approve: flow.requiresApproval,
      picking: flow.requiresPicking,
      invoice: flow.requiresInvoice,
      creditNote: flow.requiresCreditNote,
      allowStoreChange: flow.allowStoreChange
    });
  }

  toJSON() {
    return {
      approve: this.approve,
      picking: this.picking,
      invoice: this.invoice,
      creditNote: this.creditNote,
      allowStoreChange: this.allowStoreChange
    };
  }
}