import { IsEnum, IsUUID, MaxLength, MinLength, ValidateIf } from 'class-validator';
import { UserStatus } from '../../../../domain/enums/user-status.enum.js';

/** Request — listagem de utilizadores com filtros opcionais. */
export class ListUsersQueryDto {
  @ValidateIf((_, value) => value !== undefined)
  @MinLength(1)
  @MaxLength(120)
  search?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(UserStatus)
  status?: UserStatus;

  @ValidateIf((_, value) => value !== undefined)
  @IsUUID()
  profileId?: string;
}
