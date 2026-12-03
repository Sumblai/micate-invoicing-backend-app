import { Inject, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import {
  COMPANY_REPOSITORY,
  Company,
  type CompanyRepository,
} from '../../../../company/index.js';
import {
  PROFILE_REPOSITORY,
  Profile,
  type ProfileRepository,
} from '../../../../profiles/index.js';
import {
  USER_REPOSITORY,
  User,
  UserDomainService,
  type UserRepository,
} from '../../../../users/index.js';
import type {
  RegisterCompanyInput,
  RegisterCompanyResult,
} from './register-company.input.js';

/**
 * Use Case — auto-cadastro de empresa (modelo SaaS multi-empresa).
 *
 * Cria, numa única transacção:
 * 1. a empresa (tenant) com os dados fiscais;
 * 2. o perfil «Administrador» (se ainda não existir — perfis são globais);
 * 3. o utilizador administrador da empresa (companyId = empresa criada).
 *
 * Todos os dados criados depois ficam isolados por `companyId`.
 */
@Injectable()
export class RegisterCompanyUseCase
  implements UseCase<RegisterCompanyInput, RegisterCompanyResult>
{
  constructor(
    @Inject(COMPANY_REPOSITORY)
    private readonly companies: CompanyRepository,
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PROFILE_REPOSITORY) private readonly profiles: ProfileRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly userDomainService: UserDomainService,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
  ) {}

  async execute(input: RegisterCompanyInput): Promise<RegisterCompanyResult> {
    const companyId = this.ids.generate();

    const { email, password } = this.userDomainService.validateCredentials({
      email: input.admin.email,
      password: input.admin.password,
    });

    // Email globalmente único (identidade de login)
    const existing = await this.users.findByEmail(email.value);
    if (existing) {
      throw new Error('Já existe um utilizador com este email');
    }

    const company = Company.create({ id: companyId, ...input.company });

    // Perfil «Administrador» global (criado uma única vez)
    const existingProfile = await this.profiles.findByName('Administrador');
    const profile =
      existingProfile ??
      Profile.create({
        id: this.ids.generate(),
        name: 'Administrador',
        description: 'Acesso total ao sistema',
        permissions: ['*'],
      });

    const admin = User.create({
      id: this.ids.generate(),
      companyId,
      name: input.admin.name,
      email: email.value,
      passwordHash: await this.passwordHasher.hash(password.value),
      profileId: profile.id,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.companies.save(company, ctx);
      if (!existingProfile) {
        await this.profiles.save(profile);
      }
      await this.users.save(admin, ctx);
      await this.outbox.record(
        [...company.pullDomainEvents(), ...admin.pullDomainEvents()],
        ctx,
      );
    });

    return { companyId };
  }
}
