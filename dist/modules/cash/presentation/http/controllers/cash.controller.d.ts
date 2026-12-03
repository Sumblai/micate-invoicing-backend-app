import { CloseCashRegisterUseCase } from '../../../application/use-cases/close-cash-register/close-cash-register.use-case.js';
import { GetCashSummaryUseCase } from '../../../application/use-cases/get-cash-summary/get-cash-summary.use-case.js';
import { ListCashMovementsUseCase } from '../../../application/use-cases/list-cash-movements/list-cash-movements.use-case.js';
import { OpenCashRegisterUseCase } from '../../../application/use-cases/open-cash-register/open-cash-register.use-case.js';
import { RegisterCashMovementUseCase } from '../../../application/use-cases/register-cash-movement/register-cash-movement.use-case.js';
import { CloseCashRegisterDto, OpenCashRegisterDto, RegisterCashMovementDto } from '../dtos/requests/cash.request.js';
import type { CashMovementResponse, CashRegisterResponse } from '../dtos/responses/cash.response.js';
export declare class CashController {
    private readonly openCashRegister;
    private readonly closeCashRegister;
    private readonly registerCashMovement;
    private readonly listCashMovements;
    private readonly getCashSummary;
    constructor(openCashRegister: OpenCashRegisterUseCase, closeCashRegister: CloseCashRegisterUseCase, registerCashMovement: RegisterCashMovementUseCase, listCashMovements: ListCashMovementsUseCase, getCashSummary: GetCashSummaryUseCase);
    open(body: OpenCashRegisterDto): Promise<CashRegisterResponse>;
    close(body: CloseCashRegisterDto): Promise<CashRegisterResponse>;
    registerMovement(body: RegisterCashMovementDto): Promise<CashMovementResponse>;
    listMovements(page?: string, limit?: string, kind?: string): Promise<CashMovementResponse[]>;
    summary(fromDate?: string, toDate?: string): Promise<import("../../../application/use-cases/get-cash-summary/get-cash-summary.use-case.js").CashSummaryResult>;
}
