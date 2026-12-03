import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import {
  PaymentMethod,
  SaleStatus,
} from '../enums/payment-method.enum.js';
import {
  SaleCancelled,
  SaleRegistered,
  type SaleLineSnapshot,
} from '../events/sale.events.js';
import { DiscountPercentage } from '../value-objects/discount-percentage.vo.js';
import { LineQuantity } from '../value-objects/line-quantity.vo.js';
import { Money } from '../value-objects/money.vo.js';
import { InvalidSaleException } from '../exceptions/invalid-sale.exception.js';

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

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Entidade Sale (agregado) — venda do ponto de venda (POS).
 *
 * Invariantes:
 * - pelo menos uma linha, com quantidades e preços válidos;
 * - o pagamento cobre o total (para dinheiro, há troco; para os restantes
 *   métodos, o valor pago tem de ser exactamente o total);
 * - imutável após a finalização (cancelamento gera novo estado + evento).
 */
export class Sale extends AggregateRoot {
  private constructor(
    private props: SaleProps,
    private readonly _id: string,
  ) {
    super();
  }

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
  }): Sale {
    if (input.lines.length === 0) {
      throw new InvalidSaleException('A venda tem de ter pelo menos uma linha');
    }

    const paymentMethod = input.paymentMethod as PaymentMethod;
    const lineProps: SaleLineProps[] = input.lines.map((line) => {
      const quantity = LineQuantity.create(line.quantity);
      const unitPrice = Money.of(line.unitPrice);
      const discountPercentage = DiscountPercentage.of(
        line.discountPercentage ?? 0,
      );
      const gross = unitPrice.value * quantity.value;
      const lineTotal = round2(
        gross * (1 - discountPercentage.value / 100),
      );
      return {
        productId: line.productId,
        productCode: line.productCode,
        description: line.description,
        quantity,
        unitPrice,
        discountPercentage,
        lineTotal: Money.of(lineTotal),
      };
    });

    const grossTotal = round2(
      lineProps.reduce(
        (sum, line) => sum + line.unitPrice.value * line.quantity.value,
        0,
      ),
    );
    const total = round2(
      lineProps.reduce((sum, line) => sum + line.lineTotal.value, 0),
    );
    const discountTotal = round2(grossTotal - total);

    const amountPaid = Money.of(input.amountPaid);
    if (amountPaid.value < total) {
      throw new InvalidSaleException('O pagamento não cobre o total da venda');
    }
    const changeGiven =
      paymentMethod === PaymentMethod.CASH
        ? Money.of(round2(amountPaid.value - total))
        : Money.of(0);
    if (
      paymentMethod !== PaymentMethod.CASH &&
      amountPaid.value !== total
    ) {
      throw new InvalidSaleException(
        'Para pagamentos não numerários, o valor pago tem de ser igual ao total',
      );
    }

    const sale = new Sale(
      {
        companyId: input.companyId,
        // `number` definitivo atribuído pela sequência da BD no INSERT
        number: 0,
        operatorId: input.operatorId,
        customerId: input.customerId ?? null,
        status: SaleStatus.COMPLETED,
        lines: lineProps,
        subtotal: Money.of(grossTotal),
        discountTotal: Money.of(discountTotal),
        total: Money.of(total),
        paymentMethod,
        amountPaid,
        changeGiven,
        createdAt: new Date(),
      },
      input.id,
    );
    sale.raise(
      new SaleRegistered(input.id, {
        companyId: input.companyId,
        operatorId: input.operatorId,
        total,
        lines: sale.lineSnapshots(),
      }),
    );
    return sale;
  }

  static rehydrate(props: SaleProps, id: string): Sale {
    return new Sale(props, id);
  }

  cancel(reason: string | null): void {
    if (this.props.status === SaleStatus.CANCELLED) {
      throw new InvalidSaleException('A venda já está cancelada');
    }
    this.props.status = SaleStatus.CANCELLED;
    this.raise(
      new SaleCancelled(this._id, {
        companyId: this.props.companyId,
        saleNumber: this.props.number,
        reason,
        lines: this.lineSnapshots(),
      }),
    );
  }

  private lineSnapshots(): SaleLineSnapshot[] {
    return this.props.lines.map((line) => ({
      productId: line.productId,
      productCode: line.productCode,
      quantity: line.quantity.value,
      unitPrice: line.unitPrice.value,
      lineTotal: line.lineTotal.value,
    }));
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<SaleProps> {
    return this.props;
  }
}
