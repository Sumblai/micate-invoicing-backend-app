import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Company } from '../../../domain/entities/company.entity.js';
import { type CompanyRepository } from '../../../domain/repositories/company.repository.js';
export declare class FindCompanyUseCase implements UseCase<string, Company> {
    private readonly companies;
    private readonly context;
    constructor(companies: CompanyRepository, context: AuthenticationContext);
    execute(companyId: string): Promise<Company>;
}
