"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductPrice = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class ProductPrice extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        if (!Number.isFinite(raw) || raw < 0) {
            throw new Error(`Preço inválido: ${raw}`);
        }
        if (Math.round(raw * 100) !== raw * 100) {
            throw new Error(`Preço com mais de 2 casas decimais: ${raw}`);
        }
        return new ProductPrice(raw);
    }
    get value() {
        return this.props.value;
    }
}
exports.ProductPrice = ProductPrice;
//# sourceMappingURL=product-price.vo.js.map