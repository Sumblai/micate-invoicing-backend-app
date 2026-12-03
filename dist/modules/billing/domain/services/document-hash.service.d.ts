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
export declare class DocumentHashService {
    compute(document: HashableDocument, previousHash: string | null): string;
    verify(document: HashableDocument, previousHash: string | null, hash: string): boolean;
}
