import {
  IsEmail,
  IsIn,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

/** Request — configuração dos dados fiscais da empresa. */
export class ConfigureCompanyDto {
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  name!: string;

  @Matches(/^\d{10,15}$/, { message: 'NIF inválido (10–15 dígitos)' })
  vatNumber!: string;

  @IsIn(['general', 'simplified', 'exclusion'])
  vatRegime!: string;

  @IsString()
  @MinLength(3)
  @MaxLength(255)
  address!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(30)
  phone?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEmail()
  email?: string;
}
