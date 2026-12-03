import { CashMovementKind } from '../../../../domain/enums/cash-movement-kind.enum.js';
export declare class OpenCashRegisterDto {
    openedBy: string;
    openingAmount: number;
}
export declare class CloseCashRegisterDto {
    closedBy: string;
    closingAmount: number;
}
export declare class RegisterCashMovementDto {
    kind: CashMovementKind;
    amount: number;
    description: string;
    userId?: string;
    referenceId?: string;
}
