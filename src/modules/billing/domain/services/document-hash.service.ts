import { createHash } from 'node:crypto';

export interface HashableDocument {
  readonly documentNo: string;
  readonly taxRegistrationNumber: string;
  readonly documentType: string;
  readonly documentDate: string;
  readonly customerTaxID: string;
  readonly customerCountry: string;
  readonly companyName: string;
  readonly netTotal: number;
  readonly taxPayable: number;
  readonly grossTotal: number;
}

/**
 * Serviço de domínio — encadeamento e integridade dos documentos
 * (matriz de conformidade F-02/G-03; requisito do art. 19.º do DP 71/25).
 *
 * Cada documento guarda o hash do documento anterior e o seu próprio hash
 * (SHA-256 sobre os campos canónicos + hash anterior) — qualquer alteração
 * posterior quebra a cadeia e é detectável.
 */
export class DocumentHashService {
  compute(document: HashableDocument, previousHash: string | null): string {
    const canonical = [
      previousHash ?? '',
      document.documentNo,
      document.taxRegistrationNumber,
      document.documentType,
      document.documentDate,
      document.customerTaxID,
      document.customerCountry,
      document.companyName,
      document.netTotal.toFixed(2),
      document.taxPayable.toFixed(2),
      document.grossTotal.toFixed(2),
    ].join('|');
    return createHash('sha256').update(canonical).digest('hex');
  }

  /** Verifica a integridade de um documento face ao hash anterior. */
  verify(document: HashableDocument, previousHash: string | null, hash: string): boolean {
    return this.compute(document, previousHash) === hash;
  }
}
