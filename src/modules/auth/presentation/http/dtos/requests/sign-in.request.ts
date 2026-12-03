import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

/** Request — autenticação (email + palavra-passe). */
export class SignInDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(1)
  @MaxLength(4096)
  password!: string;
}
