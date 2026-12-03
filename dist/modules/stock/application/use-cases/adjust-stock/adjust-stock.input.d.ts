export interface AdjustStockInput {
    readonly productId: string;
    readonly countedQuantity: number;
    readonly reason?: string;
    readonly userId?: string;
}
