import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { Company } from '../../../domain/entities/company.entity.js';
import { type CompanyRepository } from '../../../domain/repositories/company.repository.js';
import type { ConfigureCompanyInput } from './configure-company.input.js';
export declare class ConfigureCompanyUseCase implements UseCase<ConfigureCompanyInput, Company> {
    private readonly companies;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly context;
    constructor(companies: CompanyRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: ConfigureCompanyInput): Promise<Company>;
}
