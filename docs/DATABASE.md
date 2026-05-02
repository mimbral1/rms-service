# RMS Service · Base de Datos

Motor:

```txt
SQL Server
```

ORM:

```txt
Prisma
```

## Tablas

### `rms_flows`

Guarda configuraciones de flujos.

Campos principales:

| Campo | Uso |
|---|---|
| `id` | ID del flow |
| `name` | Nombre visible |
| `method` | `store` o `home` |
| `type` | Tipo de devolución |
| `requiresApproval` | Requiere aprobación |
| `requiresPicking` | Requiere picking |
| `requiresInvoice` | Requiere facturación |
| `requiresCreditNote` | Requiere nota de crédito |
| `allowStoreChange` | Permite cambiar sucursal |
| `status` | active/inactive |

### `rms_requests`

Guarda solicitudes reales.

Campos principales:

| Campo | Uso |
|---|---|
| `id` | ID de la solicitud |
| `flowId` | Flow aplicado |
| `orderId` | Orden original |
| `csxCaseId` | Caso CSX asociado |
| `customerId` | Cliente |
| `storeId` | Sucursal operativa |
| `originalStoreId` | Sucursal original |
| `status` | Estado actual |
| `reason` | Motivo |
| `comment` | Comentario |
| `creditNoteNumber` | Nota de crédito |
| `refundAmount` | Monto reembolsado |
| `rmaId` | RMA asociado |

### `rms_request_items`

Ítems afectados por la devolución.

| Campo | Uso |
|---|---|
| `requestId` | Request asociada |
| `orderItemId` | Línea de orden |
| `sku` | SKU |
| `productName` | Nombre producto |
| `quantity` | Cantidad |
| `reason` | Motivo |
| `condition` | Condición física |
| `resolution` | Resolución |

### `rms_request_history`

Bitácora de estados.

| Campo | Uso |
|---|---|
| `requestId` | Request |
| `fromStatus` | Estado anterior |
| `toStatus` | Estado nuevo |
| `action` | Acción ejecutada |
| `comment` | Comentario |
| `userId` | Usuario / servicio |

### `outbox_events`

Eventos pendientes de publicación.

| Campo | Uso |
|---|---|
| `aggregateId` | ID del agregado |
| `aggregateType` | Tipo de agregado |
| `topic` | Topic Kafka |
| `eventName` | Nombre del evento |
| `payload` | JSON del evento |
| `status` | pending/processing/processed/failed |
| `retryCount` | Reintentos |
| `lastError` | Último error |

## Comandos

```bash
npm run prisma:generate
npm run prisma:push
npm run dev
```

## Índices importantes

- `rms_requests.orderId`
- `rms_requests.csxCaseId`
- `rms_requests.status`
- `rms_request_items.requestId`
- `outbox_events.status`
