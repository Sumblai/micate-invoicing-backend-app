import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { ProductType } from '../../../../domain/enums/product-type.enum.js';

/** Request — listagem de produtos com filtros opcionais. */
export class ListProductsQueryDto {
  @ValidateIf((_, value) => value !== undefined)
  @MinLength(1)
  @MaxLength(120)
  search?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsUUID()
  categoryId?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(ProductType)
  productType?: ProductType;

  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  active?: boolean;
}
