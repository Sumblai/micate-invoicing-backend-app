export interface CreateProductInput {
    readonly code: string;
    readonly name: string;
    readonly description?: string | null;
    readonly barcode?: string | null;
    readonly productType: string;
    readonly unitOfMeasure: string;
    readonly categoryId?: string | null;
    readonly purchasePrice: number;
    readonly salePrice: number;
}
