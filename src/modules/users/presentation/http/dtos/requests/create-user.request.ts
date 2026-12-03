import { IsEmail, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

/** Request — criação de utilizador (validação via class-validator). */
export class CreateUserDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(256)
  password!: string;

  @IsUUID()
  profileId!: string;
}
