# RMS Service

Return Management Service para Mimbral.

Administra:

- Devoluciones
- Reembolsos
- Reemplazos
- RMA
- Flujos de aprobación
- Solicitud de nota de crédito
- Integración con OMS, CSX, Inventory, WMS, TMS, Finance y SAP

---

## Stack

- Node.js
- Express
- JavaScript ES Modules
- Prisma
- SQL Server
- Kafka
- Zod
- Axios
- Pino

---

## Instalación

```bash
npm install
```

Copiar variables de entorno:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Para desarrollo local, deja activo el mock mode:

```env
USE_MOCK_CLIENTS=true
ENABLE_KAFKA_CONSUMERS=false
ENABLE_OUTBOX_PUBLISHER=false
```

Generar Prisma Client:

```bash
npm run prisma:generate
```

Crear tablas en SQL Server:

```bash
npm run prisma:push
```

Levantar proyecto:

```bash
npm run dev
```

---

## Health check

```http
GET /health
```

Respuesta:

```json
{
  "status": "ok",
  "service": "rms-service"
}
```

---

## Endpoints principales

### Flow

```http
GET    /api/flow
POST   /api/flow
GET    /api/flow/:id
PUT    /api/flow/:id
```

### Request

```http
GET    /api/request
POST   /api/request
GET    /api/request/:id
PUT    /api/request/:id
GET    /api/request/:id/action
POST   /api/request/:id/approve
POST   /api/request/:id/reject
POST   /api/request/:id/cancel
POST   /api/request/:id/refund-items
GET    /api/request/order-item/schema?orderId=ORDER_ID
```

---

## Headers requeridos

```txt
x-api-key: local-dev-key
```

Opcional:

```txt
x-user-id: user-001
```

---

## Crear Flow de prueba

```bash
curl -X POST http://localhost:3114/api/flow \
  -H "Content-Type: application/json" \
  -H "x-api-key: local-dev-key" \
  -d '{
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
  }'
```

---

## Crear Request de prueba

```bash
curl -X POST http://localhost:3114/api/request \
  -H "Content-Type: application/json" \
  -H "x-api-key: local-dev-key" \
  -H "x-user-id: user-001" \
  -d '{
    "flowId": "FLOW_ID",
    "orderId": "ORDER_ID",
    "csxCaseId": "CSX_CASE_ID",
    "customerId": "CUSTOMER_ID",
    "storeId": "MIMBRAL-TALCA",
    "reason": "Producto dañado",
    "comment": "Cliente recibió producto quebrado",
    "items": [
      {
        "orderItemId": "ORDER_ITEM_001",
        "sku": "SKU-001",
        "productName": "Taladro inalámbrico",
        "quantity": 1,
        "reason": "Dañado",
        "condition": "damaged",
        "resolution": "refund"
      }
    ]
  }'
```

---

## Aprobar Request

```bash
curl -X POST http://localhost:3114/api/request/REQUEST_ID/approve \
  -H "Content-Type: application/json" \
  -H "x-api-key: local-dev-key" \
  -H "x-user-id: supervisor-001" \
  -d '{
    "comment": "Aprobado por supervisor"
  }'
```

---

## Eventos Kafka publicados

```txt
rms.request.created
rms.request.approved
rms.request.rejected
rms.request.cancelled
rms.credit-note.requested
rms.refund.requested
rms.replacement.requested
```

---

## Flujo operativo base

```txt
CSX crea caso
↓
CSX llama a RMS
↓
RMS crea Request
↓
RMS valida Flow
↓
RMS aprueba / rechaza / cancela
↓
RMS publica eventos Kafka vía Outbox
↓
Finance / OMS / WMS / Inventory / TMS ejecutan
↓
RMS actualiza estado
↓
CSX informa al cliente
```

---

## Comandos útiles

```bash
npm run dev
npm run start
npm run prisma:generate
npm run prisma:push
npm run prisma:migrate
npm run prisma:studio
```

---

## Errores comunes

### Prisma Client no inicializado

Ejecutar:

```bash
npm run prisma:generate
```

### No conecta a SQL Server

Revisar:

```env
DATABASE_URL
```

Ejemplo:

```env
DATABASE_URL="sqlserver://localhost:1433;database=rms_service;user=sa;password=YourPassword123;encrypt=false;trustServerCertificate=true"
```

### Kafka no disponible

Si no tienes Kafka levantado, el servicio igual puede iniciar, pero fallará el Outbox Publisher al intentar publicar eventos.

Para desarrollo puedes comentar temporalmente:

```js
startOutboxPublisherJob();
await startConsumers();
```

en `src/server.js`.

### Servicios externos no existen todavía

Los clients de OMS, CSX, Finance, Inventory, WMS y TMS son contratos esperados.

Mientras esos microservicios no existan, las llamadas HTTP fallarán.

Para MVP puedes mockearlos.

---

## Orden correcto para crear el proyecto

```bash
mkdir rms-service
cd rms-service
npm init -y
npm install express cors helmet morgan dotenv zod axios kafkajs pino @prisma/client
npm install -D nodemon prisma pino-pretty
npx prisma init
```

Luego reemplazas el contenido de:

```txt
prisma/schema.prisma
```

Después:

```bash
npm run prisma:generate
npm run prisma:push
npm run dev
```

---

## Nota objetiva final

El código ya deja una base seria, pero todavía hay 3 cosas que deberías hacer antes de considerarlo “producción”:

```txt
1. Agregar tests unitarios para RequestStatusMachine.
2. Mockear o estabilizar los clients de OMS, CSX, Finance, Inventory, WMS y TMS.
3. Agregar estrategia de shutdown, reintentos e idempotencia para consumers Kafka.
```

Para desarrollo interno de Mimbral, esta estructura ya sirve como primera versión sólida del `rms-service`.
