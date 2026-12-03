import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';
import { ConfigureCompanyUseCase } from '../../../application/use-cases/configure-company/configure-company.use-case.js';
import { FindCompanyUseCase } from '../../../application/use-cases/find-company/find-company.use-case.js';
import { ConfigureCompanyDto } from '../dtos/requests/configure-company.request.js';
import type { CompanyResponse } from '../dtos/responses/company.response.js';
export declare class CompanyController {
    private readonly findCompany;
    private readonly configureCompany;
    constructor(findCompany: FindCompanyUseCase, configureCompany: ConfigureCompanyUseCase);
    get(user: AuthUser): Promise<CompanyResponse>;
    configure(body: ConfigureCompanyDto): Promise<CompanyResponse>;
}
