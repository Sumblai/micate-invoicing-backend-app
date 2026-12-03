export declare const DEFAULT_VAT_RATE = 14;
export interface TaxLineInput {
    readonly quantity: number;
    readonly unitPrice: number;
    readonly discountAmount?: number;
    readonly taxPercentage?: number;
    readonly taxExemptionCode?: string;
    readonly taxExemptionReason?: string;
}
export interface TaxLineResult {
    readonly quantity: number;
    readonly unitPrice: number;
    readonly discountAmount: number;
    readonly taxPercentage: number;
    readonly taxExemptionCode: string | null;
    readonly taxExemptionReason: string | null;
    readonly netAmount: number;
    readonly taxAmount: number;
    readonly grossAmount: number;
}
export interface TaxTotals {
    readonly lines: TaxLineResult[];
    readonly netTotal: number;
    readonly taxPayable: number;
    readonly grossTotal: number;
}
export declare class TaxCalculatorService {
    calculate(lines: TaxLineInput[]): TaxTotals;
}
