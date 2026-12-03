import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { ValueObject } from '../../../../core/domain/value-object.base.js';
import { CashRegisterAlreadyOpenException } from '../exceptions/cash.exceptions.js';
import { CashRegisterStatus } from '../enums/cash-movement-kind.enum.js';
export declare class CashAmount extends ValueObject<{
    value: number;
}> {
    private constructor();
    static of(raw: number): CashAmount;
    get value(): number;
}
export interface CashRegisterProps {
    companyId: string;
    status: CashRegisterStatus;
    openedBy: string;
    openedAt: Date;
    openingAmount: CashAmount;
    closingAmount: CashAmount | null;
    closedAt: Date | null;
    closedBy: string | null;
}
export declare class CashRegister extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static open(input: {
        id: string;
        companyId: string;
        openedBy: string;
        openingAmount: number;
    }): CashRegister;
    static rehydrate(props: CashRegisterProps, id: string): CashRegister;
    close(input: {
        closedBy: string;
        closingAmount: number;
        expectedAmount: number;
    }): void;
    ensureOpen(): void;
    get id(): string;
    get state(): Readonly<CashRegisterProps>;
}
export { CashRegisterAlreadyOpenException };
