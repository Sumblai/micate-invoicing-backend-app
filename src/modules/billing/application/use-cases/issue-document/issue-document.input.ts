import type {
  DocumentCustomerInput,
  DocumentLineInput,
} from '../../interfaces/document-filter.interface.js';

/** Input do use case IssueDocument. */
export interface IssueDocumentInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly documentType: string;
  /** Emitir a partir de uma venda existente (POS). */
  readonly saleId?: string;
  readonly establishmentNumber?: string;
  readonly customer?: DocumentCustomerInput;
  /** Linhas directas (quando não há saleId). */
  readonly lines?: DocumentLineInput[];
  /** Notas de crédito/débito: motivo e documento de referência. */
  readonly reason?: string;
  readonly referenceDocumentNo?: string;
}
