export const DOCUMENT_SIGNER = 'DOCUMENT_SIGNER';
export const QR_CODE_GENERATOR = 'QR_CODE_GENERATOR';
export const SAFT_GENERATOR = 'SAFT_GENERATOR';

/**
 * Porta de assinatura JWS RS256 (Anexo I do DE 683/25):
 * - signDocument: chave privada do EMISSOR sobre os campos canónicos;
 * - signSoftware: chave privada do PRODUTOR sobre os dados do software;
 * - signRequest: chave privada do EMISSOR sobre os parâmetros do pedido.
 */
export interface DocumentSigner {
  signDocument(payload: Record<string, unknown>): Promise<string>;
  signSoftware(payload: Record<string, unknown>): Promise<string>;
  signRequest(payload: Record<string, unknown>): Promise<string>;
}

/**
 * Porta de geração de QR Code (Anexo III do DE 683/25):
 * PNG 350×350, QR Model 2 versão 4, correcção de erros M, UTF-8.
 */
export interface QrCodeGenerator {
  generatePng(content: string): Promise<Buffer>;
}

export interface SaftInventoryInput {
  readonly taxRegistrationNumber: string;
  readonly companyName: string;
  readonly fiscalYear: number;
  readonly costingMethod: string;
  readonly items: Array<{
    readonly productType: string;
    readonly productCode: string;
    readonly productDescription: string;
    readonly quantity: number;
    readonly unitOfMeasure: string;
    readonly value: number;
  }>;
}

export interface SaftInvoicingInput {
  readonly taxRegistrationNumber: string;
  readonly companyName: string;
  readonly fiscalYear: number;
  readonly startDate: string;
  readonly endDate: string;
  readonly documents: Array<{
    readonly documentNo: string;
    readonly documentType: string;
    readonly documentDate: string;
    readonly customerTaxID: string;
    readonly grossTotal: number;
    readonly taxPayable: number;
    readonly netTotal: number;
  }>;
}

/** Porta de geração de ficheiros SAF-T(AO) (XSD SAFTAO1.01_01). */
export interface SaftGenerator {
  generateInventoryXml(input: SaftInventoryInput): string;
  generateInvoicingXml(input: SaftInvoicingInput): string;
}
