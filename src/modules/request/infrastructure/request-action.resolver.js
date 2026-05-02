import { REQUEST_STATUS } from '../../../shared/constants/request-status.js';

export class RequestActionResolver {
  resolve({ request, flow, nextStatuses }) {
    const actions = [];

    if (nextStatuses.includes(REQUEST_STATUS.APPROVED)) {
      actions.push(this.approveAction(request));
    }

    if (nextStatuses.includes(REQUEST_STATUS.REJECTED)) {
      actions.push(this.rejectAction(request));
    }

    if (nextStatuses.includes(REQUEST_STATUS.CANCELLED)) {
      actions.push(this.cancelAction(request));
    }

    if (nextStatuses.includes(REQUEST_STATUS.REFUND_PENDING)) {
      actions.push(this.refundItemsAction(request));
    }

    if (nextStatuses.includes(REQUEST_STATUS.WAITING_RETURN)) {
      actions.push(this.waitingReturnAction(request));
    }

    if (nextStatuses.includes(REQUEST_STATUS.REPLACEMENT_PENDING)) {
      actions.push(this.replacementAction(request));
    }

    if (nextStatuses.includes(REQUEST_STATUS.COMPLETED)) {
      actions.push(this.completeAction(request));
    }

    return actions;
  }

  approveAction(request) {
    return {
      kind: 'generic',
      name: 'ApproveRequest',
      componentAttributes: {
        icon: 'check_circle_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'approve'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ],
        fields: [
          {
            name: 'comment',
            component: 'Textarea',
            componentAttributes: {
              label: 'Comentario de aprobacion',
              placeholder: 'Ej: Revisado y aprobado por supervisor'
            }
          }
        ]
      }
    };
  }

  rejectAction(request) {
    return {
      kind: 'generic',
      name: 'RejectRequest',
      componentAttributes: {
        icon: 'close_circle_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'reject'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ],
        fields: [
          {
            name: 'comment',
            component: 'Textarea',
            componentAttributes: {
              label: 'Motivo de rechazo',
              placeholder: 'Ej: No corresponde segun politica de devolucion'
            }
          }
        ]
      }
    };
  }

  cancelAction(request) {
    return {
      kind: 'generic',
      name: 'CancelRequest',
      componentAttributes: {
        icon: 'cross_big_circle_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'cancel'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ],
        fields: [
          {
            name: 'confirmCancelation',
            component: 'Checkbox',
            componentAttributes: {
              label: 'Confirmo que quiero cancelar esta solicitud'
            }
          },
          {
            name: 'motive',
            component: 'Input',
            componentAttributes: {
              label: 'Motivo',
              placeholder: 'Ej: Cliente desistio'
            }
          },
          {
            name: 'comment',
            component: 'Textarea',
            componentAttributes: {
              label: 'Comentario',
              placeholder: 'Detalle adicional de la cancelacion'
            }
          }
        ]
      }
    };
  }

  refundItemsAction(request) {
    return {
      kind: 'generic',
      name: 'RefundItems',
      componentAttributes: {
        icon: 'money_return_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'refund-items'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ],
        fields: [
          {
            name: 'items',
            component: 'RequestItemsSelector',
            componentAttributes: {
              label: 'Items a devolver',
              requestId: request.id
            }
          },
          {
            name: 'creditNoteNumber',
            component: 'Input',
            componentAttributes: {
              label: 'Numero de nota de credito',
              placeholder: 'Ej: NC-12345'
            }
          },
          {
            name: 'rmaId',
            component: 'Input',
            componentAttributes: {
              label: 'RMA asociado',
              placeholder: 'Ej: RMA-2026-0001'
            }
          }
        ]
      }
    };
  }

  waitingReturnAction(request) {
    return {
      kind: 'generic',
      name: 'WaitForReturn',
      componentAttributes: {
        icon: 'package_return_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'waiting-return'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ]
      }
    };
  }

  replacementAction(request) {
    return {
      kind: 'generic',
      name: 'CreateReplacement',
      componentAttributes: {
        icon: 'replace_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'create-replacement'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ],
        fields: [
          {
            name: 'targetStoreId',
            component: 'StoreSelector',
            componentAttributes: {
              label: 'Sucursal de reemplazo',
              requestId: request.id
            }
          }
        ]
      }
    };
  }

  completeAction(request) {
    return {
      kind: 'generic',
      name: 'CompleteRequest',
      componentAttributes: {
        icon: 'check_big_circle_bold',
        endpoint: {
          service: 'rms',
          namespace: 'request',
          method: 'complete'
        },
        endpointParameters: [
          {
            name: 'id',
            target: 'path',
            value: {
              static: request.id
            }
          }
        ]
      }
    };
  }
}