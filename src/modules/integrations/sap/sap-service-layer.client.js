import axios from 'axios';
import https from 'https';
import { env } from '../../../config/env.js';

export class SapServiceLayerClient {
  constructor() {
    this.http = axios.create({
      baseURL: env.SAP_SERVICE_LAYER_URL,
      timeout: 20000,
      httpsAgent: new https.Agent({
        rejectUnauthorized: false
      })
    });

    this.sessionCookie = null;
  }

  async login() {
    const { data, headers } = await this.http.post('/Login', {
      CompanyDB: env.SAP_COMPANY_DB,
      UserName: env.SAP_USERNAME,
      Password: env.SAP_PASSWORD
    });

    const cookies = headers['set-cookie'];

    if (cookies?.length) {
      this.sessionCookie = cookies.map(cookie => cookie.split(';')[0]).join('; ');
    }

    return data;
  }

  async request(config) {
    if (!this.sessionCookie) {
      await this.login();
    }

    try {
      const response = await this.http.request({
        ...config,
        headers: {
          ...(config.headers || {}),
          Cookie: this.sessionCookie
        }
      });

      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        await this.login();

        const retryResponse = await this.http.request({
          ...config,
          headers: {
            ...(config.headers || {}),
            Cookie: this.sessionCookie
          }
        });

        return retryResponse.data;
      }

      throw error;
    }
  }

  async getDocumentByDocEntry(docEntry) {
    return this.request({
      method: 'GET',
      url: `/Invoices(${docEntry})`
    });
  }

  async createCreditNoteFromInvoice({ cardCode, docDate, comments, lines }) {
    return this.request({
      method: 'POST',
      url: '/CreditNotes',
      data: {
        CardCode: cardCode,
        DocDate: docDate,
        Comments: comments,
        DocumentLines: lines.map(line => ({
          ItemCode: line.itemCode,
          Quantity: line.quantity,
          UnitPrice: line.unitPrice,
          TaxCode: line.taxCode,
          WarehouseCode: line.warehouseCode,
          BaseType: line.baseType,
          BaseEntry: line.baseEntry,
          BaseLine: line.baseLine
        }))
      }
    });
  }
}