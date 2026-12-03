import { IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';

/** Request — criação de estabelecimento. */
export class CreateEstablishmentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  code!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name!: string;

  @IsString()
  @MinLength(3)
  @MaxLength(255)
  address!: string;
}

/**
 * Request — actualização de estabelecimento (nome e/ou morada).
 * Campos podem ser omitidos, mas não enviados como `null`.
 */
export class UpdateEstablishmentDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  address?: string;
}
