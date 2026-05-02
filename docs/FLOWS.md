# RMS Service · Flujos operativos

## 1. Devolución de dinero

```txt
Cliente solicita devolución
↓
CSX crea caso
↓
RMS crea Request
↓
RMS valida Flow moneyRefund
↓
Supervisor aprueba
↓
RMS solicita nota de crédito a Finance
↓
Finance emite NC en SAP
↓
RMS solicita reembolso
↓
Finance confirma reembolso
↓
RMS completa Request
↓
CSX informa al cliente
```

## 2. Devolución de producto + dinero

```txt
Cliente solicita devolución
↓
CSX crea caso
↓
RMS crea Request
↓
RMS queda esperando devolución física
↓
WMS recibe producto
↓
Inventory clasifica stock
↓
RMS solicita nota de crédito
↓
Finance emite NC
↓
Finance procesa reembolso
↓
RMS completa Request
```

## 3. Reemplazo con devolución previa

```txt
Cliente solicita cambio
↓
CSX crea caso
↓
RMS crea Request
↓
RMS exige devolución previa
↓
TMS coordina retiro o cliente entrega en tienda
↓
WMS recibe producto
↓
Inventory inspecciona
↓
RMS solicita reemplazo
↓
OMS crea orden de reemplazo
↓
TMS despacha nuevo producto
↓
RMS completa Request
```

## 4. Reemplazo sin devolución previa

```txt
Cliente solicita cambio
↓
CSX crea caso
↓
RMS crea Request
↓
Supervisor aprueba
↓
RMS solicita reemplazo
↓
OMS crea orden de reemplazo
↓
WMS/Picking prepara producto
↓
TMS despacha
↓
RMS completa Request
```

## Estados

```txt
draft
created
pending_approval
approved
rejected
cancelled
waiting_return
return_received
return_inspected
credit_note_pending
credit_note_issued
refund_pending
refunded
replacement_pending
replacement_created
replacement_dispatched
completed
failed
```

## Reglas de negocio

### Aprobación

Si el Flow tiene:

```json
{
  "approve": true
}
```

la Request nace en:

```txt
pending_approval
```

Si no requiere aprobación, nace en:

```txt
approved
```

### Nota de crédito

Si el Flow tiene:

```json
{
  "creditNote": true
}
```

RMS debe solicitar nota de crédito a Finance.

### Picking

Si el Flow tiene:

```json
{
  "picking": true
}
```

RMS debe solicitar reemplazo o preparación logística.

### Cambio de sucursal

Si el Flow tiene:

```json
{
  "allowStoreChange": false
}
```

la devolución debe operar en la sucursal original de la venta.
