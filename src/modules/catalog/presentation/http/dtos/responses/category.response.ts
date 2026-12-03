/** Response — categoria de produtos. */
export interface CategoryResponse {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly createdAt: Date;
}
