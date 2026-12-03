import { IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';

/** Request — criação de categoria. */
export class CreateCategoryDto {
  @IsString()
  @MinLength(2)
  @MaxLength(60)
  name!: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(255)
  description?: string;
}
