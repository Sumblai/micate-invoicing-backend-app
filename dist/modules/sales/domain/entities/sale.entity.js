"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sale = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const payment_method_enum_js_1 = require("../enums/payment-method.enum.js");
const sale_events_js_1 = require("../events/sale.events.js");
const discount_percentage_vo_js_1 = require("../value-objects/discount-percentage.vo.js");
const line_quantity_vo_js_1 = require("../value-objects/line-quantity.vo.js");
const money_vo_js_1 = require("../value-objects/money.vo.js");
const invalid_sale_exception_js_1 = require("../exceptions/invalid-sale.exception.js");
function round2(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
class Sale extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static register(input) {
        if (input.lines.length === 0) {
            throw new invalid_sale_exception_js_1.InvalidSaleException('A venda tem de ter pelo menos uma linha');
        }
        const paymentMethod = input.paymentMethod;
        const lineProps = input.lines.map((line) => {
            const quantity = line_quantity_vo_js_1.LineQuantity.create(line.quantity);
            const unitPrice = money_vo_js_1.Money.of(line.unitPrice);
            const discountPercentage = discount_percentage_vo_js_1.DiscountPercentage.of(line.discountPercentage ?? 0);
            const gross = unitPrice.value * quantity.value;
            const lineTotal = round2(gross * (1 - discountPercentage.value / 100));
            return {
                productId: line.productId,
                productCode: line.productCode,
                description: line.description,
                quantity,
                unitPrice,
                discountPercentage,
                lineTotal: money_vo_js_1.Money.of(lineTotal),
            };
        });
        const grossTotal = round2(lineProps.reduce((sum, line) => sum + line.unitPrice.value * line.quantity.value, 0));
        const total = round2(lineProps.reduce((sum, line) => sum + line.lineTotal.value, 0));
        const discountTotal = round2(grossTotal - total);
        const amountPaid = money_vo_js_1.Money.of(input.amountPaid);
        if (amountPaid.value < total) {
            throw new invalid_sale_exception_js_1.InvalidSaleException('O pagamento não cobre o total da venda');
        }
        const changeGiven = paymentMethod === payment_method_enum_js_1.PaymentMethod.CASH
            ? money_vo_js_1.Money.of(round2(amountPaid.value - total))
            : money_vo_js_1.Money.of(0);
        if (paymentMethod !== payment_method_enum_js_1.PaymentMethod.CASH &&
            amountPaid.value !== total) {
            throw new invalid_sale_exception_js_1.InvalidSaleException('Para pagamentos não numerários, o valor pago tem de ser igual ao total');
        }
        const sale = new Sale({
            companyId: input.companyId,
            number: 0,
            operatorId: input.operatorId,
            customerId: input.customerId ?? null,
            status: payment_method_enum_js_1.SaleStatus.COMPLETED,
            lines: lineProps,
            subtotal: money_vo_js_1.Money.of(grossTotal),
            discountTotal: money_vo_js_1.Money.of(discountTotal),
            total: money_vo_js_1.Money.of(total),
            paymentMethod,
            amountPaid,
            changeGiven,
            createdAt: new Date(),
        }, input.id);
        sale.raise(new sale_events_js_1.SaleRegistered(input.id, {
            companyId: input.companyId,
            operatorId: input.operatorId,
            total,
            lines: sale.lineSnapshots(),
        }));
        return sale;
    }
    static rehydrate(props, id) {
        return new Sale(props, id);
    }
    cancel(reason) {
        if (this.props.status === payment_method_enum_js_1.SaleStatus.CANCELLED) {
            throw new invalid_sale_exception_js_1.InvalidSaleException('A venda já está cancelada');
        }
        this.props.status = payment_method_enum_js_1.SaleStatus.CANCELLED;
        this.raise(new sale_events_js_1.SaleCancelled(this._id, {
            companyId: this.props.companyId,
            saleNumber: this.props.number,
            reason,
            lines: this.lineSnapshots(),
        }));
    }
    lineSnapshots() {
        return this.props.lines.map((line) => ({
            productId: line.productId,
            productCode: line.productCode,
            quantity: line.quantity.value,
            unitPrice: line.unitPrice.value,
            lineTotal: line.lineTotal.value,
        }));
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.Sale = Sale;
//# sourceMappingURL=sale.entity.js.map