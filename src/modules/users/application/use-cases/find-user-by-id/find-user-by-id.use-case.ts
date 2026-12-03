import { Inject, Injectable } from '@nestjs/common';
import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { UserNotFoundException } from '../../../domain/exceptions/user-not-found.exception.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';

/** Use Case — obter um utilizador pelo id (escopo: empresa autenticada). */
@Injectable()
export class FindUserByIdUseCase implements UseCase<string, User> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(id: string): Promise<User> {
    const companyId = this.context.requireUser().companyId;
    const user = await this.users.findById(id, companyId);
    if (!user) throw new UserNotFoundException(id);
    return user;
  }
}
