import { Sale, type SaleLineProps, type SaleProps } from '../../../domain/entities/sale.entity.js';
import {
  PaymentMethod,
  SaleStatus,
} from '../../../domain/enums/payment-method.enum.js';
import { DiscountPercentage } from '../../../domain/value-objects/discount-percentage.vo.js';
import { LineQuantity } from '../../../domain/value-objects/line-quantity.vo.js';
import { Money } from '../../../domain/value-objects/money.vo.js';

export interface SaleLineRow {
  id: string;
  productId: string;
  productCode: string;
  description: string;
  quantity: unknown;
  unitPrice: unknown;
  discountPercentage: unknown;
  lineTotal: unknown;
}

export interface SaleRow {
  id: string;
  companyId: string;
  number: number;
  operatorId: string;
  customerId: string | null;
  status: string;
  subtotal: unknown;
  discountTotal: unknown;
  total: unknown;
  paymentMethod: string;
  amountPaid: unknown;
  changeGiven: unknown;
  createdAt: Date;
  lines?: SaleLineRow[];
}

/** Mapper — linha(s) da BD ↔ entidade de domínio. */
export class SalePersistenceMapper {
  static toDomain(row: SaleRow): Sale {
    const props: SaleProps = {
      companyId: row.companyId,
      number: row.number,
      operatorId: row.operatorId,
      customerId: row.customerId,
      status: row.status as SaleStatus,
      lines: (row.lines ?? []).map((line) => this.lineToDomain(line)),
      subtotal: Money.of(Number(row.subtotal)),
      discountTotal: Money.of(Number(row.discountTotal)),
      total: Money.of(Number(row.total)),
      paymentMethod: row.paymentMethod as PaymentMethod,
      amountPaid: Money.of(Number(row.amountPaid)),
      changeGiven: Money.of(Number(row.changeGiven)),
      createdAt: row.createdAt,
    };
    return Sale.rehydrate(props, row.id);
  }

  private static lineToDomain(row: SaleLineRow): SaleLineProps {
    return {
      productId: row.productId,
      productCode: row.productCode,
      description: row.description,
      quantity: LineQuantity.create(Number(row.quantity)),
      unitPrice: Money.of(Number(row.unitPrice)),
      discountPercentage: DiscountPercentage.of(Number(row.discountPercentage)),
      lineTotal: Money.of(Number(row.lineTotal)),
    };
  }
}
