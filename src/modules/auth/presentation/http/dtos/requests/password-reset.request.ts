import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

/** Request — pedir recuperação de palavra-passe. */
export class RequestPasswordResetDto {
  @IsEmail()
  email!: string;
}

/** Request — confirmar recuperação de palavra-passe. */
export class ResetPasswordDto {
  @IsString()
  @MinLength(10)
  @MaxLength(200)
  token!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(256)
  password!: string;
}
