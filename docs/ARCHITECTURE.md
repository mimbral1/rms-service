# RMS Service · Arquitectura

## Stack

- Node.js
- Express
- JavaScript ES Modules
- Prisma
- SQL Server
- Kafka
- Axios
- Zod
- Pino Logger

## Estilo arquitectónico

El servicio usa Clean Architecture:

```txt
interfaces
↓
application
↓
domain
↑
infrastructure
```

## Capas

### Domain

Contiene reglas puras.

Ejemplos:

- Request
- RequestItem
- RequestStatusMachine
- RequestEventFactory
- Flow

No debe depender de Express, Prisma, Kafka ni Axios.

### Application

Contiene casos de uso.

Ejemplos:

- Crear Request
- Aprobar Request
- Rechazar Request
- Cancelar Request
- Reembolsar ítems
- Listar acciones posibles

### Infrastructure

Implementa detalles técnicos.

Ejemplos:

- Repositorios SQL Server
- Publicador Kafka
- Clientes HTTP
- Cliente SAP Service Layer

### Interfaces

Expone HTTP.

Ejemplos:

- Controllers
- Routes
- Schemas Zod

## Estructura

```txt
src/
├── config/
├── shared/
├── modules/
│   ├── flow/
│   ├── request/
│   ├── integrations/
│   ├── outbox/
│   └── consumers/
```

## Diagrama macro

```mermaid
flowchart TD
    CSX[CSX Service] --> RMS[RMS Service]
    RMS --> OMS[OMS Service]
    RMS --> FIN[Finance Service]
    RMS --> INV[Inventory Service]
    RMS --> WMS[WMS Service]
    RMS --> TMS[TMS Service]
    FIN --> SAP[SAP Business One]
    RMS --> KAFKA[Kafka]
    KAFKA --> CSX
    KAFKA --> OMS
    KAFKA --> FIN
    KAFKA --> INV
    KAFKA --> WMS
    KAFKA --> TMS
```

## Patrón Outbox

El servicio no publica eventos directamente después de cambiar estado.

Primero guarda:

1. Cambio en SQL Server.
2. Evento en tabla `outbox_events`.

Luego un job publica a Kafka.

Esto evita inconsistencias si Kafka está caído.

```txt
Use Case
↓
SQL Server transaction
↓
Outbox Event pending
↓
Outbox Job
↓
Kafka
↓
Outbox Event processed
```

## Decisión importante

RMS no debe emitir nota de crédito directo en SAP.

Correcto:

```txt
RMS → Finance Service → SAP
```

Aceptable para MVP:

```txt
RMS → SAP Service Layer
```

Pero solo temporalmente.
