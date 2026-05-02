# RMS Service · Endpoints

Base URL local:

```txt
http://localhost:3114/api
```

Todos los endpoints requieren:

```txt
x-api-key: local-dev-key
```

Opcional:

```txt
x-user-id: user-001
```

---

# Flow

## Crear Flow

```http
POST /api/flow
```

Body:

```json
{
  "name": "Devolución de dinero",
  "method": "store",
  "type": "moneyRefund",
  "actions": {
    "approve": true,
    "picking": false,
    "invoice": false,
    "creditNote": true,
    "allowStoreChange": false
  },
  "status": "active"
}
```

Respuesta:

```json
{
  "id": "flow-id"
}
```

## Listar Flows

```http
GET /api/flow
```

Headers de paginación:

```txt
x-janis-page: 1
x-janis-page-size: 60
```

Query:

```txt
sortBy=name
sortDirection=asc
```

## Obtener Flow

```http
GET /api/flow/:id
```

## Actualizar Flow

```http
PUT /api/flow/:id
```

---

# Request

## Crear Request

```http
POST /api/request
```

Body:

```json
{
  "flowId": "flow-id",
  "orderId": "order-id",
  "csxCaseId": "case-id",
  "customerId": "customer-id",
  "storeId": "MIMBRAL-TALCA",
  "reason": "Producto dañado",
  "comment": "Cliente recibió producto quebrado",
  "items": [
    {
      "orderItemId": "order-item-id",
      "sku": "SKU-001",
      "productName": "Taladro inalámbrico",
      "quantity": 1,
      "reason": "Dañado",
      "condition": "damaged",
      "resolution": "refund"
    }
  ]
}
```

Respuesta:

```json
{
  "id": "request-id"
}
```

## Listar Requests

```http
GET /api/request
```

Filtros:

```txt
filters[flowId]=flow-id
filters[orderId]=order-id
filters[csxCaseId]=case-id
filters[status]=approved
```

## Obtener Request

```http
GET /api/request/:id
```

## Reemplazar Request

```http
PUT /api/request/:id
```

## Ver acciones posibles

```http
GET /api/request/:id/action
```

Respuesta ejemplo:

```json
[
  {
    "kind": "generic",
    "name": "ApproveRequest",
    "componentAttributes": {
      "icon": "check_circle_bold"
    }
  }
]
```

## Aprobar Request

```http
POST /api/request/:id/approve
```

Body:

```json
{
  "comment": "Aprobado por supervisor"
}
```

## Rechazar Request

```http
POST /api/request/:id/reject
```

Body:

```json
{
  "comment": "No corresponde devolución"
}
```

## Cancelar Request

```http
POST /api/request/:id/cancel
```

Body:

```json
{
  "confirmCancelation": true,
  "motive": "Cliente desistió",
  "comment": "Cliente decidió mantener el producto"
}
```

## Reembolsar ítems

```http
POST /api/request/:id/refund-items
```

Body:

```json
{
  "items": [
    {
      "id": "order-item-id",
      "quantity": 1
    }
  ],
  "creditNoteNumber": "NC-12345",
  "rmaId": "RMA-2026-0001",
  "comment": "Reembolso aprobado"
}
```

## Obtener schema de ítems de orden

```http
GET /api/request/order-item/schema?orderId=ORDER_ID
```

También se acepta el formato legacy:

```http
GET /api/request/order-item/schema?filters[order]=ORDER_ID
```
