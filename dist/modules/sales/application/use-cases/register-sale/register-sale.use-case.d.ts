import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { type ProductRepository } from '../../../../catalog/index.js';
import { type StockItemRepository } from '../../../../stock/index.js';
import { type CashRegisterRepository } from '../../../../cash/domain/repositories/cash.repository.js';
import { Sale } from '../../../domain/entities/sale.entity.js';
import { type SaleRepository } from '../../../domain/repositories/sale.repository.js';
import type { RegisterSaleInput } from './register-sale.input.js';
export declare class RegisterSaleUseCase implements UseCase<RegisterSaleInput, Sale> {
    private readonly sales;
    private readonly products;
    private readonly stockItems;
    private readonly cashRegisters;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly context;
    constructor(sales: SaleRepository, products: ProductRepository, stockItems: StockItemRepository, cashRegisters: CashRegisterRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: RegisterSaleInput): Promise<Sale>;
}
