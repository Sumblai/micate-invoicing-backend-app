// Módulo Company — API pública do módulo.
export { CompanyModule } from './company.module.js';

// Domínio
export {
  Company,
  VatRegime,
  type CompanyProps,
} from './domain/entities/company.entity.js';
export { CompanyVatNumber } from './domain/value-objects/company-vat-number.vo.js';
export { CompanyConfigured } from './domain/events/company.events.js';
export {
  COMPANY_REPOSITORY,
  type CompanyRepository,
} from './domain/repositories/company.repository.js';
export { CompanyNotFoundException } from './domain/exceptions/company-not-found.exception.js';

// Application
export { ConfigureCompanyUseCase } from './application/use-cases/configure-company/configure-company.use-case.js';
export type { ConfigureCompanyInput } from './application/use-cases/configure-company/configure-company.input.js';
export { FindCompanyUseCase } from './application/use-cases/find-company/find-company.use-case.js';
export { CompanyResponseMapper } from './application/mappers/company-response.mapper.js';

// Presentation
export { CompanyPolicy } from './presentation/http/policies/company.policy.js';
export type { CompanyResponse } from './presentation/http/dtos/responses/company.response.js';
