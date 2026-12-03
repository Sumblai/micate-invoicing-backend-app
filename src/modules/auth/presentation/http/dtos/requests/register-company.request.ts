import { IsEmail, IsIn, IsString, Matches, MaxLength, MinLength, ValidateIf } from 'class-validator';

/**
 * Request — auto-cadastro de empresa (modelo SaaS multi-empresa).
 * Cria a empresa e o respectivo administrador numa única operação.
 */
export class RegisterCompanyDto {
  // ---- Empresa (dados fiscais — art. 10.º do DP 71/25) ----
  @IsString()
  @MinLength(2)
  @MaxLength(160)
  companyName!: string;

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
  companyEmail?: string;

  // ---- Administrador da empresa ----
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  adminName!: string;

  @IsEmail()
  adminEmail!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(256)
  adminPassword!: string;
}
