import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import type { UserFilter } from '../../interfaces/user-filter.interface.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';

/** Use Case — listar utilizadores com filtros opcionais. */
@Injectable()
export class ListUsersUseCase implements UseCase<UserFilter, User[]> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(filter?: UserFilter): Promise<User[]> {
    const companyId = this.context.requireUser().companyId;
    return this.users.findAll(companyId, filter);
  }
}


