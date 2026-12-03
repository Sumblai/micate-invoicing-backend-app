import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { UserNotFoundException } from '../../../domain/exceptions/user-not-found.exception.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';

/** Use Case — obter um utilizador pelo email. */
@Injectable()
export class FindUserByEmailUseCase implements UseCase<string, User> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
  ) {}

  async execute(email: string): Promise<User> {
    const user = await this.users.findByEmail(email.toLowerCase().trim());
    if (!user) throw new UserNotFoundException(email);
    return user;
  }
}


