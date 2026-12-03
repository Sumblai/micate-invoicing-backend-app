import {
  IsNumber,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';

/**
 * Request — actualização de produto.
 * Campos podem ser omitidos, mas não enviados como `null` (excepto
 * `barcode` e `categoryId`, que aceitam `null` para limpar o valor).
 * `code`, `productType` e `unitOfMeasure` não são alteráveis.
 */
export class UpdateProductDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(500)
  description?: string | null;

  @ValidateIf((_, value) => value !== undefined && value !== null)
  @Matches(/^\d{8,14}$/, { message: 'Código de barras inválido (8–14 dígitos)' })
  barcode?: string | null;

  @ValidateIf((_, value) => value !== undefined && value !== null)
  @IsUUID()
  categoryId?: string | null;

  @ValidateIf((_, value) => value !== undefined)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  purchasePrice?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  salePrice?: number;
}
