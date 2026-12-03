import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class CompanyNotFoundException extends DomainException {
  readonly code = 'COMPANY_NOT_FOUND';

  constructor() {
    super('Empresa ainda não configurada');
  }
}
