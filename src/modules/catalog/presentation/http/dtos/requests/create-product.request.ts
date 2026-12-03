import {
  IsEnum,
  IsNumber,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { ProductType } from '../../../../domain/enums/product-type.enum.js';
import { UnitOfMeasure } from '../../../../domain/enums/unit-of-measure.enum.js';

/** Request — criação de produto. */
export class CreateProductDto {
  @IsString()
  @MinLength(1)
  @MaxLength(30)
  code!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(500)
  description?: string;

  @ValidateIf((_, value) => value !== undefined && value !== null)
  @Matches(/^\d{8,14}$/, { message: 'Código de barras inválido (8–14 dígitos)' })
  barcode?: string | null;

  @IsEnum(ProductType)
  productType!: ProductType;

  @IsEnum(UnitOfMeasure)
  unitOfMeasure!: UnitOfMeasure;

  @ValidateIf((_, value) => value !== undefined && value !== null)
  @IsUUID()
  categoryId?: string | null;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  purchasePrice!: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  salePrice!: number;
}
