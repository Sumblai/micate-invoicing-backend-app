"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quantity = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class Quantity extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static of(raw) {
        if (!Number.isFinite(raw) || raw < 0) {
            throw new Error(`Quantidade inválida: ${raw}`);
        }
        if (Math.round(raw * 1000) !== raw * 1000) {
            throw new Error(`Quantidade com mais de 3 casas decimais: ${raw}`);
        }
        return new Quantity(raw);
    }
    static positive(raw) {
        const quantity = Quantity.of(raw);
        if (quantity.value === 0) {
            throw new Error('A quantidade tem de ser maior que zero');
        }
        return quantity;
    }
    get value() {
        return this.props.value;
    }
}
exports.Quantity = Quantity;
//# sourceMappingURL=quantity.vo.js.map