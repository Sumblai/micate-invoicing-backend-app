// Módulo Sales — API pública do módulo.
export { SalesModule } from './sales.module.js';

// Domínio
export { Sale, type SaleProps, type SaleLineProps } from './domain/entities/sale.entity.js';
export {
  PaymentMethod,
  SaleStatus,
} from './domain/enums/payment-method.enum.js';
export { Money } from './domain/value-objects/money.vo.js';
export { DiscountPercentage } from './domain/value-objects/discount-percentage.vo.js';
export { LineQuantity } from './domain/value-objects/line-quantity.vo.js';
export {
  SaleRegistered,
  SaleCancelled,
  type SaleLineSnapshot,
} from './domain/events/sale.events.js';
export {
  SALE_REPOSITORY,
  type SaleRepository,
} from './domain/repositories/sale.repository.js';
export { SaleNotFoundException } from './domain/exceptions/sale-not-found.exception.js';
export { InvalidSaleException } from './domain/exceptions/invalid-sale.exception.js';

// Application
export type { SaleFilter } from './application/interfaces/sale-filter.interface.js';
export { RegisterSaleUseCase } from './application/use-cases/register-sale/register-sale.use-case.js';
export type { RegisterSaleInput } from './application/use-cases/register-sale/register-sale.input.js';
export { CancelSaleUseCase } from './application/use-cases/cancel-sale/cancel-sale.use-case.js';
export type { CancelSaleInput } from './application/use-cases/cancel-sale/cancel-sale.input.js';
export { FindSaleByIdUseCase } from './application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js';
export { ListSalesUseCase } from './application/use-cases/list-sales/list-sales.use-case.js';
export { SaleResponseMapper } from './application/mappers/sale-response.mapper.js';

// Presentation
export { SalePolicy } from './presentation/http/policies/sale.policy.js';
export type {
  SaleResponse,
  SaleLineResponse,
} from './presentation/http/dtos/responses/sale.response.js';
