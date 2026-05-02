import { prisma } from '../../../config/database.js';

export class SapSqlClient {
  async getInvoiceByDocEntry(docEntry) {
    return prisma.$queryRaw`
      SELECT 
        T0.DocEntry,
        T0.DocNum,
        T0.CardCode,
        T0.CardName,
        T0.DocDate,
        T0.DocTotal,
        T0.DocStatus
      FROM OINV T0
      WHERE T0.DocEntry = ${docEntry}
    `;
  }

  async getInvoiceLinesByDocEntry(docEntry) {
    return prisma.$queryRaw`
      SELECT
        T1.DocEntry,
        T1.LineNum,
        T1.ItemCode,
        T1.Dscription,
        T1.Quantity,
        T1.Price,
        T1.WhsCode,
        T1.TaxCode
      FROM INV1 T1
      WHERE T1.DocEntry = ${docEntry}
      ORDER BY T1.LineNum
    `;
  }

  async getBusinessPartner(cardCode) {
    return prisma.$queryRaw`
      SELECT
        CardCode,
        CardName,
        LicTradNum,
        Phone1,
        E_Mail
      FROM OCRD
      WHERE CardCode = ${cardCode}
    `;
  }

  async getItemStock(itemCode, warehouseCode) {
    return prisma.$queryRaw`
      SELECT
        ItemCode,
        WhsCode,
        OnHand,
        IsCommited,
        OnOrder
      FROM OITW
      WHERE ItemCode = ${itemCode}
        AND WhsCode = ${warehouseCode}
    `;
  }
}