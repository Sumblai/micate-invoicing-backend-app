import type { Company } from '../../domain/entities/company.entity.js';
import type { CompanyResponse } from '../../presentation/http/dtos/responses/company.response.js';

/** Mapper — entidade Company → resposta da API. */
export class CompanyResponseMapper {
  static toResponse(company: Company): CompanyResponse {
    const state = company.state;
    return {
      id: company.id,
      name: state.name,
      vatNumber: state.vatNumber.value,
      vatRegime: state.vatRegime,
      address: state.address,
      phone: state.phone,
      email: state.email,
      createdAt: state.createdAt,
      updatedAt: state.updatedAt,
    };
  }
}
