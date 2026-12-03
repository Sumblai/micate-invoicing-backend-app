"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalePersistenceMapper = void 0;
const sale_entity_js_1 = require("../../../domain/entities/sale.entity.js");
const discount_percentage_vo_js_1 = require("../../../domain/value-objects/discount-percentage.vo.js");
const line_quantity_vo_js_1 = require("../../../domain/value-objects/line-quantity.vo.js");
const money_vo_js_1 = require("../../../domain/value-objects/money.vo.js");
class SalePersistenceMapper {
    static toDomain(row) {
        const props = {
            companyId: row.companyId,
            number: row.number,
            operatorId: row.operatorId,
            customerId: row.customerId,
            status: row.status,
            lines: (row.lines ?? []).map((line) => this.lineToDomain(line)),
            subtotal: money_vo_js_1.Money.of(Number(row.subtotal)),
            discountTotal: money_vo_js_1.Money.of(Number(row.discountTotal)),
            total: money_vo_js_1.Money.of(Number(row.total)),
            paymentMethod: row.paymentMethod,
            amountPaid: money_vo_js_1.Money.of(Number(row.amountPaid)),
            changeGiven: money_vo_js_1.Money.of(Number(row.changeGiven)),
            createdAt: row.createdAt,
        };
        return sale_entity_js_1.Sale.rehydrate(props, row.id);
    }
    static lineToDomain(row) {
        return {
            productId: row.productId,
            productCode: row.productCode,
            description: row.description,
            quantity: line_quantity_vo_js_1.LineQuantity.create(Number(row.quantity)),
            unitPrice: money_vo_js_1.Money.of(Number(row.unitPrice)),
            discountPercentage: discount_percentage_vo_js_1.DiscountPercentage.of(Number(row.discountPercentage)),
            lineTotal: money_vo_js_1.Money.of(Number(row.lineTotal)),
        };
    }
}
exports.SalePersistenceMapper = SalePersistenceMapper;
//# sourceMappingURL=sale.persistence.mapper.js.map