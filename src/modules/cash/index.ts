// Módulo Cash — API pública do módulo.
export { CashModule } from './cash.module.js';

// Domínio
export {
  CashRegister,
  CashAmount,
  type CashRegisterProps,
} from './domain/entities/cash-register.entity.js';
export {
  CashMovementKind,
  CashRegisterStatus,
} from './domain/enums/cash-movement-kind.enum.js';
export {
  CashRegisterOpened,
  CashRegisterClosed,
  CashMovementRegistered,
} from './domain/events/cash.events.js';
export {
  CASH_REGISTER_REPOSITORY,
  CASH_MOVEMENT_REPOSITORY,
  CashMovement,
  type CashMovementProps,
  type CashRegisterRepository,
  type CashMovementRepository,
} from './domain/repositories/cash.repository.js';
export {
  CashRegisterNotFoundException,
  CashRegisterAlreadyOpenException,
  CashRegisterNotOpenException,
  InvalidCashMovementException,
} from './domain/exceptions/cash.exceptions.js';

// Application
export { OpenCashRegisterUseCase } from './application/use-cases/open-cash-register/open-cash-register.use-case.js';
export { CloseCashRegisterUseCase } from './application/use-cases/close-cash-register/close-cash-register.use-case.js';
export { RegisterCashMovementUseCase } from './application/use-cases/register-cash-movement/register-cash-movement.use-case.js';
export { ListCashMovementsUseCase } from './application/use-cases/list-cash-movements/list-cash-movements.use-case.js';
export {
  GetCashSummaryUseCase,
  type CashSummaryResult,
} from './application/use-cases/get-cash-summary/get-cash-summary.use-case.js';
export { CashResponseMapper } from './application/mappers/cash-response.mapper.js';

// Presentation
export { CashPolicy } from './presentation/http/policies/cash.policy.js';
export type {
  CashRegisterResponse,
  CashMovementResponse,
} from './presentation/http/dtos/responses/cash.response.js';
