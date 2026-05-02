import { env } from './env.js';

export const services = {
  oms: env.OMS_SERVICE_URL,
  csx: env.CSX_SERVICE_URL,
  inventory: env.INVENTORY_SERVICE_URL,
  wms: env.WMS_SERVICE_URL,
  tms: env.TMS_SERVICE_URL,
  finance: env.FINANCE_SERVICE_URL,
  sap: env.SAP_SERVICE_LAYER_URL
};