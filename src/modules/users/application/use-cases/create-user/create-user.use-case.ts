import { Inject, Injectable } from '@nestjs/common';
import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProfileByIdUseCase } from '../../../../profiles/application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js';
import { UserDomainService } from '../../../domain/services/user-domain.service.js';
import { User } from '../../../domain/entities/user.entity.js';
import { UserAlreadyExistsException } from '../../../domain/exceptions/user-already-exists.exception.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../domain/repositories/user.repository.js';
import {
  PASSWORD_HASHER_PORT,
  type PasswordHasherPort,
} from '../../interfaces/password-hasher.interface.js';
import type { CreateUserInput } from './create-user.input.js';

/**
 * Use Case — criação de utilizador (na empresa do utilizador autenticado).
 *
 * Persiste o agregado User e os seus eventos de domínio na MESMA
 * transacção (Transactional Outbox).
 */
@Injectable()
export class CreateUserUseCase implements UseCase<CreateUserInput, User> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER_PORT)
    private readonly passwordHasher: PasswordHasherPort,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly userDomainService: UserDomainService,
    private readonly findProfileById: FindProfileByIdUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CreateUserInput): Promise<User> {
    const companyId = this.context.requireUser().companyId;
    const email = input.email.toLowerCase().trim();
    const existing = await this.users.findByEmail(email);
    if (existing) {
      throw new UserAlreadyExistsException(email);
    }
    await this.findProfileById.execute(input.profileId); // lança PROFILE_NOT_FOUND

    const passwordHash = await this.passwordHasher.hash(input.password);
    const user = User.create({
      id: this.ids.generate(),
      companyId,
      name: input.name,
      email,
      passwordHash,
      profileId: input.profileId,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.users.save(user, ctx);
      await this.outbox.record(user.pullDomainEvents(), ctx);
    });

    return user;
  }
}
