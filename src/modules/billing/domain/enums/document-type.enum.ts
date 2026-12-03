/**
 * Tipos de documento de facturação electrónica (Anexo I do DE 683/25).
 * Os códigos são os oficiais da AGT (SAF-T(AO)).
 */
export enum DocumentType {
  /** FT — Factura */
  INVOICE = 'FT',
  /** FR — Factura/Recibo */
  INVOICE_RECEIPT = 'FR',
  /** TV — Talão de Venda */
  SALES_SLIP = 'TV',
  /** RC — Recibo Emitido */
  RECEIPT_ISSUED = 'RC',
  /** RG — Recibo */
  RECEIPT = 'RG',
  /** NC — Nota de Crédito (rectificação/anulação) */
  CREDIT_NOTE = 'NC',
  /** ND — Nota de Débito */
  DEBIT_NOTE = 'ND',
  /** FG — Factura Global */
  GLOBAL_INVOICE = 'FG',
  /** FA — Factura de Adiantamento */
  ADVANCE_INVOICE = 'FA',
  /** AF — Factura/Recibo de Autofacturação */
  SELF_BILLING = 'AF',
}

/** Estado do documento perante a AGT (serviço obterEstado). */
export enum AgtDocumentStatus {
  /** Por submeter */
  PENDING = 'PENDING',
  /** Submetido, aguardando validação posterior */
  SUBMITTED = 'SUBMITTED',
  /** V — válida */
  VALID = 'V',
  /** I — inválida (não existe para efeitos fiscais) */
  INVALID = 'I',
  /** P — válida com penalização (envio > 24h sem contingência) */
  VALID_WITH_PENALTY = 'P',
}

/** Modo de emissão (art. 18.º do DP 71/25). */
export enum IssuanceMode {
  NORMAL = 'NORMAL',
  CONTINGENCY = 'CONTINGENCY',
}

/** Estado do documento no registo (documentStatus do Anexo I). */
export enum DocumentStatus {
  NORMAL = 'N',
  CORRECTION = 'C',
}
