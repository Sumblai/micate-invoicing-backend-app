import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { PaymentMethod, SaleStatus } from '../enums/payment-method.enum.js';
import { DiscountPercentage } from '../value-objects/discount-percentage.vo.js';
import { LineQuantity } from '../value-objects/line-quantity.vo.js';
import { Money } from '../value-objects/money.vo.js';
export interface SaleLineProps {
    productId: string;
    productCode: string;
    description: string;
    quantity: LineQuantity;
    unitPrice: Money;
    discountPercentage: DiscountPercentage;
    lineTotal: Money;
}
export interface SaleProps {
    companyId: string;
    number: number;
    operatorId: string;
    customerId: string | null;
    status: SaleStatus;
    lines: SaleLineProps[];
    subtotal: Money;
    discountTotal: Money;
    total: Money;
    paymentMethod: PaymentMethod;
    amountPaid: Money;
    changeGiven: Money;
    createdAt: Date;
}
export declare class Sale extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static register(input: {
        id: string;
        companyId: string;
        operatorId: string;
        customerId?: string | null;
        lines: Array<{
            productId: string;
            productCode: string;
            description: string;
            quantity: number;
            unitPrice: number;
            discountPercentage?: number;
        }>;
        paymentMethod: string;
        amountPaid: number;
    }): Sale;
    static rehydrate(props: SaleProps, id: string): Sale;
    cancel(reason: string | null): void;
    private lineSnapshots;
    get id(): string;
    get state(): Readonly<SaleProps>;
}
