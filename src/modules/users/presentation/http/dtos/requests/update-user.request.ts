import {
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

/**
 * Request — actualização de utilizador (nome e/ou perfil).
 * `@ValidateIf(value !== undefined)`: o campo pode ser omitido, mas não
 * pode ser enviado como `null`.
 */
export class UpdateUserDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsUUID()
  profileId?: string;
}

/** Request — reposição de palavra-passe por administrador. */
export class SetUserPasswordDto {
  @IsString()
  @MinLength(8)
  @MaxLength(256)
  password!: string;
}
