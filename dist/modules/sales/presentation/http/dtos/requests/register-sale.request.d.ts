import { PaymentMethod } from '../../../../domain/enums/payment-method.enum.js';
export declare class SaleLineDto {
    productId: string;
    quantity: number;
    discountPercentage?: number;
    unitPrice?: number;
}
export declare class RegisterSaleDto {
    operatorId: string;
    customerId?: string;
    lines: SaleLineDto[];
    paymentMethod: PaymentMethod;
    amountPaid: number;
}
export declare class CancelSaleDto {
    reason?: string;
}
