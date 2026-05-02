# RMS Service · Integración SAP

## Regla principal

RMS no debería emitir documentos directamente en SAP.

Correcto:

```txt
RMS → Finance Service → SAP B1
```

## Por qué

La nota de crédito y los reembolsos tienen impacto:

- Tributario
- Contable
- Financiero
- Operativo

Por eso deben centralizarse en Finance Service.

## Flujo recomendado para nota de crédito

```txt
RMS aprueba devolución
↓
RMS publica rms.credit-note.requested
↓
Finance Service consume evento
↓
Finance valida orden/factura
↓
Finance emite nota de crédito en SAP
↓
Finance publica finance.credit-note.issued
↓
RMS actualiza Request a credit_note_issued
```

## Uso temporal del cliente SAP

El proyecto incluye:

```txt
src/modules/integrations/sap/sap-service-layer.client.js
src/modules/integrations/sap/sap-sql.client.js
```

Estos archivos sirven para MVP o consultas puntuales.

## Service Layer

Operaciones posibles:

- Login
- Consultar factura
- Crear nota de crédito

## SQL SAP

Operaciones posibles:

- Consultar factura en `OINV`
- Consultar líneas en `INV1`
- Consultar cliente en `OCRD`
- Consultar stock en `OITW`

## Advertencia

No hacer updates directos en tablas SAP por SQL.

Permitido:

```txt
SELECT
```

No permitido:

```txt
INSERT
UPDATE
DELETE
```

Para escritura usar:

```txt
SAP Service Layer
```

o un servicio autorizado.
