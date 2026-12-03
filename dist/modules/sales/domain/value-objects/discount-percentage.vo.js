"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscountPercentage = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class DiscountPercentage extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static of(raw) {
        if (!Number.isFinite(raw) || raw < 0 || raw > 100) {
            throw new Error(`Percentagem de desconto inválida: ${raw}`);
        }
        return new DiscountPercentage(raw);
    }
    get value() {
        return this.props.value;
    }
}
exports.DiscountPercentage = DiscountPercentage;
//# sourceMappingURL=discount-percentage.vo.js.map