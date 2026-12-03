import { Inject, Injectable } from '@nestjs/common';
import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { Company } from '../../../domain/entities/company.entity.js';
import { CompanyNotFoundException } from '../../../domain/exceptions/company-not-found.exception.js';
import {
  COMPANY_REPOSITORY,
  type CompanyRepository,
} from '../../../domain/repositories/company.repository.js';
import type { ConfigureCompanyInput } from './configure-company.input.js';

/**
 * Use Case — configurar os dados fiscais DA PRÓPRIA empresa
 * (companyId do utilizador autenticado). Publica CompanyConfigured.
 */
@Injectable()
export class ConfigureCompanyUseCase
  implements UseCase<ConfigureCompanyInput, Company>
{
  constructor(
    @Inject(COMPANY_REPOSITORY) private readonly companies: CompanyRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: ConfigureCompanyInput): Promise<Company> {
    const companyId = this.context.requireUser().companyId;
    const existing = await this.companies.findById(companyId);

    const company = existing
      ? (existing.update(input), existing)
      : Company.create({ id: companyId, ...input });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.companies.save(company, ctx);
      await this.outbox.record(company.pullDomainEvents(), ctx);
    });

    const saved = await this.companies.findById(companyId);
    if (!saved) throw new CompanyNotFoundException();
    return saved;
  }
}
