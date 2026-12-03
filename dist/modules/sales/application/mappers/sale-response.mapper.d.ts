import type { Sale } from '../../domain/entities/sale.entity.js';
import type { SaleResponse } from '../../presentation/http/dtos/responses/sale.response.js';
export declare class SaleResponseMapper {
    static toResponse(sale: Sale): SaleResponse;
    static toResponseList(sales: Sale[]): SaleResponse[];
}
