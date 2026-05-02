# RMS Service · Contexto

## Propósito

El `rms-service` administra solicitudes de devolución, reembolso, reemplazo y RMA en Mimbral.

No reemplaza al CSX Service, OMS, Inventory, WMS, TMS ni Finance Service. Su responsabilidad es controlar el ciclo de vida operativo de una devolución.

## Responsabilidad principal

El RMS responde preguntas como:

- ¿Qué tipo de devolución corresponde?
- ¿Requiere aprobación?
- ¿Requiere nota de crédito?
- ¿Requiere devolución física del producto?
- ¿Requiere reemplazo?
- ¿Qué estado tiene la solicitud?
- ¿Qué acciones puede ejecutar el usuario en este momento?

## Qué NO hace RMS

RMS no debe:

- Emitir directamente documentos tributarios.
- Mover stock físicamente.
- Crear despachos directamente sin TMS.
- Atender reclamos conversacionales con cliente.
- Ser el maestro de la orden original.

Eso corresponde a otros servicios.

## Servicios relacionados

| Servicio | Responsabilidad |
|---|---|
| CSX Service | Caso postventa / reclamo / atención cliente |
| RMS Service | Devolución, reembolso, reemplazo, RMA |
| OMS Service | Orden original |
| WMS Service | Recepción física del producto devuelto |
| Inventory Service | Reintegro, cuarentena o merma de stock |
| Finance Service | Nota de crédito, reembolso, integración SAP |
| TMS Service | Retiro a domicilio o nuevo despacho |
| SAP B1 | Documentos y contabilidad |

## Flujo macro

```txt
Cliente reclama
↓
CSX crea caso
↓
CSX solicita devolución/reembolso/reemplazo
↓
RMS crea Request
↓
RMS evalúa Flow
↓
RMS aprueba, rechaza o cancela
↓
RMS publica eventos Kafka
↓
Otros servicios ejecutan
↓
RMS actualiza estado
↓
CSX informa al cliente
```

## Entidades principales

### Flow

Define el tipo de flujo.

Ejemplos:

- Devolución de dinero
- Devolución de producto + devolución de dinero
- Reemplazo con devolución previa
- Reemplazo sin devolución previa

### Request

Es la solicitud real asociada a una orden.

### Request Item

Ítem específico de la orden que se devuelve, reembolsa o reemplaza.

### Request History

Bitácora de cambios de estado.

### Outbox Event

Evento pendiente de publicación en Kafka.
