import type { Establishment } from '../../domain/entities/establishment.entity.js';
import type { EstablishmentResponse } from '../../presentation/http/dtos/responses/establishment.response.js';

/** Mapper — entidade Establishment → resposta da API. */
export class EstablishmentResponseMapper {
  static toResponse(establishment: Establishment): EstablishmentResponse {
    const state = establishment.state;
    return {
      id: establishment.id,
      companyId: state.companyId,
      code: state.code.value,
      name: state.name,
      address: state.address,
      active: state.active,
      createdAt: state.createdAt,
    };
  }

  static toResponseList(
    establishments: Establishment[],
  ): EstablishmentResponse[] {
    return establishments.map((establishment) =>
      this.toResponse(establishment),
    );
  }
}
