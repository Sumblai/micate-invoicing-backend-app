import {
  IsEnum,
  IsNotIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';
import { MovementType } from '../../../../domain/enums/movement-type.enum.js';

/** Request — registo de movimentação de stock (entrada/saída). */
export class RegisterStockMovementDto {
  @IsUUID()
  productId!: string;

  @IsEnum(MovementType)
  @IsNotIn([MovementType.SALE_OUT], {
    message:
      'A saída por venda (SALE_OUT) é gerada automaticamente pelo sistema e não pode ser registada manualmente',
  })
  type!: MovementType;

  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.001)
  quantity!: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  reason?: string;

  @IsOptional()
  @IsUUID()
  userId?: string;
}

/** Request — ajuste de stock por contagem física (inventário). */
export class AdjustStockDto {
  @IsUUID()
  productId!: string;

  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0)
  countedQuantity!: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  reason?: string;

  @IsOptional()
  @IsUUID()
  userId?: string;
}

/** Request — definição de stock mínimo. */
export class SetMinimumQuantityDto {
  @IsUUID()
  productId!: string;

  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0)
  minQuantity!: number;
}
