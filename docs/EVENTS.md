# RMS Service · Eventos Kafka

## Eventos publicados por RMS

| Topic | Cuándo se publica |
|---|---|
| `rms.request.created` | Cuando se crea una Request |
| `rms.request.approved` | Cuando se aprueba |
| `rms.request.rejected` | Cuando se rechaza |
| `rms.request.cancelled` | Cuando se cancela |
| `rms.return.waiting` | Cuando queda esperando devolución física |
| `rms.return.received` | Cuando se recibe devolución |
| `rms.return.inspected` | Cuando se inspecciona devolución |
| `rms.credit-note.requested` | Cuando RMS solicita nota de crédito |
| `rms.credit-note.issued` | Cuando se registra nota de crédito emitida |
| `rms.refund.requested` | Cuando se solicita reembolso |
| `rms.refund.completed` | Cuando se completa reembolso |
| `rms.replacement.requested` | Cuando se solicita reemplazo |
| `rms.replacement.created` | Cuando se crea reemplazo |
| `rms.request.completed` | Cuando termina la Request |
| `rms.request.failed` | Cuando falla la Request |

## Payload base

```json
{
  "eventName": "RmsRequestCreated",
  "requestId": "request-id",
  "flowId": "flow-id",
  "orderId": "order-id",
  "csxCaseId": "case-id",
  "customerId": "customer-id",
  "storeId": "MIMBRAL-TALCA",
  "status": "pending_approval",
  "creditNoteNumber": null,
  "refundAmount": null,
  "rmaId": null,
  "occurredAt": "2026-05-02T20:00:00.000Z"
}
```

## Eventos consumidos por RMS

| Topic | Uso |
|---|---|
| `csx.case.requires-return` | CSX informa que un caso requiere devolución |
| `oms.order.updated` | OMS informa cambio en orden |
| `finance.credit-note.issued` | Finance informa nota de crédito emitida |
| `wms.return.received` | WMS informa recepción física |
| `inventory.return.processed` | Inventory informa procesamiento de stock devuelto |

## Reglas

1. Todo evento debe tener `requestId` cuando afecta una Request.
2. Todo evento debe tener `occurredAt`.
3. Todo evento debe ser idempotente.
4. Los eventos publicados por RMS deben pasar por Outbox.
5. No publicar eventos directamente desde controllers.
