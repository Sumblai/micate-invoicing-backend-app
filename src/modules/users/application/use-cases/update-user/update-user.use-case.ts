import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProfileByIdUseCase } from '../../../../profiles/application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { UserNotFoundException } from '../../../domain/exceptions/user-not-found.exception.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';
import type { UpdateUserCommand } from './update-user.input.js';

/** Use Case — actualizar utilizador (nome e perfil). */
@Injectable()
export class UpdateUserUseCase implements UseCase<UpdateUserCommand, User> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    private readonly context: AuthenticationContext,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly findProfileById: FindProfileByIdUseCase,
  ) {}

  async execute(command: UpdateUserCommand): Promise<User> {
    const companyId = this.context.requireUser().companyId;
    const user = await this.users.findById(command.id, companyId);
    if (!user) throw new UserNotFoundException(command.id);

    const { changes } = command;
    if (changes.name !== undefined) user.changeName(changes.name);
    if (changes.profileId !== undefined) {
      await this.findProfileById.execute(changes.profileId); // lança PROFILE_NOT_FOUND
      user.changeProfile(changes.profileId);
    }

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.users.save(user, ctx);
      await this.outbox.record(user.pullDomainEvents(), ctx);
    });

    const updated = await this.users.findById(command.id, companyId);
    if (!updated) throw new UserNotFoundException(command.id);
    return updated;
  }
}


