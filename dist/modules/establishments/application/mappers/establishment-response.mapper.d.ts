import type { Establishment } from '../../domain/entities/establishment.entity.js';
import type { EstablishmentResponse } from '../../presentation/http/dtos/responses/establishment.response.js';
export declare class EstablishmentResponseMapper {
    static toResponse(establishment: Establishment): EstablishmentResponse;
    static toResponseList(establishments: Establishment[]): EstablishmentResponse[];
}
