import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import { ListProductsUseCase } from '../../../../catalog/application/use-cases/list-products/list-products.use-case.js';
import { ListStockItemsUseCase } from '../../../../stock/application/use-cases/list-stock-items/list-stock-items.use-case.js';
import { type SaftGenerator } from '../../interfaces/generator-ports.interface.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export interface GenerateSaftInput {
    readonly kind: 'inventory' | 'invoicing';
    readonly year?: number;
}
export interface GenerateSaftResult {
    readonly filename: string;
    readonly xml: string;
}
export declare class GenerateSaftUseCase implements UseCase<GenerateSaftInput, GenerateSaftResult> {
    private readonly saft;
    private readonly documents;
    private readonly findCompany;
    private readonly listStockItems;
    private readonly listProducts;
    private readonly context;
    constructor(saft: SaftGenerator, documents: FiscalDocumentRepository, findCompany: FindCompanyUseCase, listStockItems: ListStockItemsUseCase, listProducts: ListProductsUseCase, context: AuthenticationContext);
    execute(input: GenerateSaftInput): Promise<GenerateSaftResult>;
}
