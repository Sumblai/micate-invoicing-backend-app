import type { Company } from '../../domain/entities/company.entity.js';
import type { CompanyResponse } from '../../presentation/http/dtos/responses/company.response.js';
export declare class CompanyResponseMapper {
    static toResponse(company: Company): CompanyResponse;
}
