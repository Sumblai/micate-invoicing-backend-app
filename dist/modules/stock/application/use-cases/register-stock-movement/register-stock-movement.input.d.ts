export interface RegisterStockMovementInput {
    readonly companyId?: string;
    readonly productId: string;
    readonly type: string;
    readonly quantity: number;
    readonly reason?: string;
    readonly userId?: string;
    readonly referenceId?: string;
}
