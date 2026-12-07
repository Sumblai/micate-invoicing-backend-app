import { forwardRef, Module } from '@nestjs/common';
import { SalesModule } from '../sales/sales.module.js';
import { CloseCashRegisterUseCase } from './application/use-cases/close-cash-register/close-cash-register.use-case.js';
import { GetCashSummaryUseCase } from './application/use-cases/get-cash-summary/get-cash-summary.use-case.js';
import { ListCashMovementsUseCase } from './application/use-cases/list-cash-movements/list-cash-movements.use-case.js';
import { OpenCashRegisterUseCase } from './application/use-cases/open-cash-register/open-cash-register.use-case.js';
import { RegisterCashMovementUseCase } from './application/use-cases/register-cash-movement/register-cash-movement.use-case.js';
import {
  CashMovementRepositoryImpl,
  CashRegisterRepositoryImpl,
  CashRegisterRepositoryProvider,
  CashMovementRepositoryProvider,
} from './infrastructure/persistence/repositories/cash.repository.impl.js';
import { SaleCashHandler } from './infrastructure/services/sale-cash.handler.js';
import { CashController } from './presentation/http/controllers/cash.controller.js';
import { CashPolicy } from './presentation/http/policies/cash.policy.js';

/**
 * Módulo Cash — caixa e gestão financeira (Fase 7 do plano).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → CashRegister (agregado) e CashMovement, enums, eventos,
 *                    portas, excepções
 * - application/   → use cases (open/close/register/list/summary), mappers
 * - infrastructure/→ persistência Prisma + SaleCashHandler (eventos de venda)
 * - presentation/  → http/ (controller, dtos class-validator, policy)
 */
@Module({
  imports: [forwardRef(() => SalesModule)],
  controllers: [CashController],
  providers: [
    // Use cases
    OpenCashRegisterUseCase,
    CloseCashRegisterUseCase,
    RegisterCashMovementUseCase,
    ListCashMovementsUseCase,
    GetCashSummaryUseCase,
    // Infraestrutura
    CashRegisterRepositoryImpl,
    CashMovementRepositoryImpl,
    CashRegisterRepositoryProvider,
    CashMovementRepositoryProvider,
    SaleCashHandler,
    // Políticas
    CashPolicy,
  ],
  exports: [
    RegisterCashMovementUseCase,
    ListCashMovementsUseCase,
    GetCashSummaryUseCase,
    // Repositório exportado para o módulo Sales (regra: venda exige caixa aberto).
    CashRegisterRepositoryProvider,
  ],
})
export class CashModule {}
