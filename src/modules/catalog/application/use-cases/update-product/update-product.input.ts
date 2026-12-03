/** Input do use case UpdateProduct. */
export interface UpdateProductInput {
  readonly name?: string;
  readonly description?: string | null;
  readonly barcode?: string | null;
  readonly categoryId?: string | null;
  readonly purchasePrice?: number;
  readonly salePrice?: number;
}

export interface UpdateProductCommand {
  readonly id: string;
  readonly changes: UpdateProductInput;
}
