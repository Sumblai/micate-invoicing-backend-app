import { Type } from 'class-transformer';
import {
  IsDate,
  IsEnum,
  IsOptional,
  IsUUID,
  ValidateIf,
} from 'class-validator';
import { MovementType } from '../../../../domain/enums/movement-type.enum.js';

/** Request — listagem de movimentações com filtros opcionais. */
export class ListStockMovementsQueryDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsUUID()
  productId?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(MovementType)
  type?: MovementType;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  fromDate?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  toDate?: Date;
}
