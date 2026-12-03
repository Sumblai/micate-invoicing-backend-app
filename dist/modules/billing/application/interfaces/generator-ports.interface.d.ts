export declare const DOCUMENT_SIGNER = "DOCUMENT_SIGNER";
export declare const QR_CODE_GENERATOR = "QR_CODE_GENERATOR";
export declare const SAFT_GENERATOR = "SAFT_GENERATOR";
export interface DocumentSigner {
    signDocument(payload: Record<string, unknown>): Promise<string>;
    signSoftware(payload: Record<string, unknown>): Promise<string>;
    signRequest(payload: Record<string, unknown>): Promise<string>;
}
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
export interface SaftGenerator {
    generateInventoryXml(input: SaftInventoryInput): string;
    generateInvoicingXml(input: SaftInvoicingInput): string;
}
