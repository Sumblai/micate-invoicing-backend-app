import { CancelSaleUseCase } from '../../../application/use-cases/cancel-sale/cancel-sale.use-case.js';
import { FindSaleByIdUseCase } from '../../../application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js';
import { ListSalesUseCase } from '../../../application/use-cases/list-sales/list-sales.use-case.js';
import { RegisterSaleUseCase } from '../../../application/use-cases/register-sale/register-sale.use-case.js';
import { ListSalesQueryDto } from '../dtos/requests/list-sales.request.js';
import { CancelSaleDto, RegisterSaleDto } from '../dtos/requests/register-sale.request.js';
import type { SaleResponse } from '../dtos/responses/sale.response.js';
export declare class SalesController {
    private readonly registerSale;
    private readonly findSaleById;
    private readonly listSales;
    private readonly cancelSale;
    constructor(registerSale: RegisterSaleUseCase, findSaleById: FindSaleByIdUseCase, listSales: ListSalesUseCase, cancelSale: CancelSaleUseCase);
    list(query: ListSalesQueryDto): Promise<SaleResponse[]>;
    register(body: RegisterSaleDto): Promise<SaleResponse>;
    get(id: string): Promise<SaleResponse>;
    cancel(id: string, body: CancelSaleDto): Promise<SaleResponse>;
}
