import {
  IsEnum,
  IsNotIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { CashMovementKind } from '../../../../domain/enums/cash-movement-kind.enum.js';

/** Request — abertura de caixa. */
export class OpenCashRegisterDto {
  @IsUUID()
  openedBy!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  openingAmount!: number;
}

/** Request — fecho de caixa (contagem física). */
export class CloseCashRegisterDto {
  @IsUUID()
  closedBy!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  closingAmount!: number;
}

/** Request — movimentação financeira (despesa/receita/sangria/entrada). */
export class RegisterCashMovementDto {
  @IsEnum(CashMovementKind)
  @IsNotIn([CashMovementKind.SALE_IN], {
    message:
      'O movimento de venda (SALE_IN) é gerado automaticamente pelo sistema e não pode ser registado manualmente',
  })
  kind!: CashMovementKind;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  amount!: number;

  @IsString()
  @MinLength(2)
  @MaxLength(255)
  description!: string;

  @IsOptional()
  @IsUUID()
  userId?: string;

  @IsOptional()
  @MaxLength(60)
  referenceId?: string;
}
