import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { UserNotFoundException } from '../../../domain/exceptions/user-not-found.exception.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';

/** Use Case — desactivar utilizador (a conta fica inactiva, sem eliminação: auditoria). */
@Injectable()
export class DeactivateUserUseCase implements UseCase<string, User> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    private readonly context: AuthenticationContext,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
  ) {}

  async execute(id: string): Promise<User> {
    const companyId = this.context.requireUser().companyId;
    const user = await this.users.findById(id, companyId);
    if (!user) throw new UserNotFoundException(id);

    user.deactivate();
    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.users.save(user, ctx);
      await this.outbox.record(user.pullDomainEvents(), ctx);
    });

    const updated = await this.users.findById(id, companyId);
    if (!updated) throw new UserNotFoundException(id);
    return updated;
  }
}


