export interface RegisterSaleInput {
    readonly operatorId: string;
    readonly customerId?: string;
    readonly lines: Array<{
        readonly productId: string;
        readonly quantity: number;
        readonly discountPercentage?: number;
        readonly unitPrice?: number;
    }>;
    readonly paymentMethod: string;
    readonly amountPaid: number;
}
