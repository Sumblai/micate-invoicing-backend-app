export interface DocumentFilter {
    readonly documentType?: string;
    readonly agtStatus?: string;
    readonly saleId?: string;
    readonly fromDate?: Date;
    readonly toDate?: Date;
}
export interface DocumentLineInput {
    readonly productCode: string;
    readonly description: string;
    readonly quantity: number;
    readonly unitPrice: number;
    readonly discountAmount?: number;
    readonly taxPercentage?: number;
    readonly taxExemptionCode?: string;
    readonly taxExemptionReason?: string;
}
export interface DocumentCustomerInput {
    readonly taxID?: string;
    readonly country?: string;
    readonly name?: string;
}
