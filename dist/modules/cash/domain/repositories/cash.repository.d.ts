import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { CashMovementKind } from '../enums/cash-movement-kind.enum.js';
import type { CashRegister } from '../entities/cash-register.entity.js';
export declare const CASH_REGISTER_REPOSITORY = "CASH_REGISTER_REPOSITORY";
export declare const CASH_MOVEMENT_REPOSITORY = "CASH_MOVEMENT_REPOSITORY";
export interface CashMovementProps {
    companyId: string;
    registerId: string | null;
    kind: CashMovementKind;
    amount: number;
    description: string;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date;
}
export declare class CashMovement {
    private readonly props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        registerId: string | null;
        kind: CashMovementKind;
        amount: number;
        description: string;
        referenceId?: string | null;
        userId?: string | null;
        createdAt?: Date;
    }): CashMovement;
    static rehydrate(props: CashMovementProps, id: string): CashMovement;
    get id(): string;
    get state(): Readonly<CashMovementProps>;
}
export interface CashRegisterRepository {
    findOpen(companyId: string): Promise<CashRegister | null>;
    findById(id: string, companyId: string): Promise<CashRegister | null>;
    save(register: CashRegister, ctx: TransactionContext): Promise<void>;
}
export interface CashMovementRepository {
    save(movement: CashMovement, ctx: TransactionContext): Promise<void>;
    findRecent(companyId: string, limit: number, offset: number, kind?: string): Promise<CashMovement[]>;
    sumByKind(companyId: string, fromDate?: Date, toDate?: Date): Promise<Array<{
        kind: string;
        total: number;
    }>>;
}
