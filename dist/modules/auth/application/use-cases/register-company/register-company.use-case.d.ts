import { PasswordHasher } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { type CompanyRepository } from '../../../../company/index.js';
import { type ProfileRepository } from '../../../../profiles/index.js';
import { UserDomainService, type UserRepository } from '../../../../users/index.js';
import type { RegisterCompanyInput, RegisterCompanyResult } from './register-company.input.js';
export declare class RegisterCompanyUseCase implements UseCase<RegisterCompanyInput, RegisterCompanyResult> {
    private readonly companies;
    private readonly users;
    private readonly profiles;
    private readonly passwordHasher;
    private readonly userDomainService;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    constructor(companies: CompanyRepository, users: UserRepository, profiles: ProfileRepository, passwordHasher: PasswordHasher, userDomainService: UserDomainService, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort);
    execute(input: RegisterCompanyInput): Promise<RegisterCompanyResult>;
}
