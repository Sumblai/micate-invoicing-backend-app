import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UserPassword } from '../../../domain/value-objects/user-password.vo.js';
import { UserNotFoundException } from '../../../domain/exceptions/user-not-found.exception.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';
import {
  PASSWORD_HASHER_PORT,
  type PasswordHasherPort,
} from '../../interfaces/password-hasher.interface.js';
import type { SetUserPasswordInput } from './set-user-password.input.js';

/**
 * Use Case — reposição de palavra-passe por administrador.
 * (O módulo auth trata da auto-reposição via token de recuperação.)
 */
@Injectable()
export class SetUserPasswordUseCase
  implements UseCase<SetUserPasswordInput, void>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    private readonly context: AuthenticationContext,
    @Inject(PASSWORD_HASHER_PORT)
    private readonly passwordHasher: PasswordHasherPort,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
  ) {}

  async execute(input: SetUserPasswordInput): Promise<void> {
    const companyId = this.context.requireUser().companyId;
    const user = await this.users.findById(input.userId, companyId);
    if (!user) throw new UserNotFoundException(input.userId);

    const password = UserPassword.create(input.password); // política de password

    user.changePassword(
      await this.passwordHasher.hash(password.value),
      'admin',
    );

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.users.save(user, ctx);
      await this.outbox.record(user.pullDomainEvents(), ctx);
    });
  }
}


