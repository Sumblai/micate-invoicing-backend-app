import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Company } from '../../../domain/entities/company.entity.js';
import { CompanyNotFoundException } from '../../../domain/exceptions/company-not-found.exception.js';
import {
  COMPANY_REPOSITORY,
  type CompanyRepository,
} from '../../../domain/repositories/company.repository.js';

/**
 * Use Case — obter os dados fiscais de uma empresa (companyId explícito:
 * chamado por outros módulos — billing, establishments — com o tenant
 * correcto, nunca confiado do pedido do cliente).
 */
@Injectable()
export class FindCompanyUseCase implements UseCase<string, Company> {
  constructor(
    @Inject(COMPANY_REPOSITORY) private readonly companies: CompanyRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(companyId: string): Promise<Company> {
    const company = await this.companies.findById(companyId);
    if (!company) throw new CompanyNotFoundException();
    return company;
  }
}
