"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineQuantity = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class LineQuantity extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        if (!Number.isFinite(raw) || raw <= 0) {
            throw new Error(`Quantidade de linha inválida: ${raw}`);
        }
        if (Math.round(raw * 1000) !== raw * 1000) {
            throw new Error(`Quantidade com mais de 3 casas decimais: ${raw}`);
        }
        return new LineQuantity(raw);
    }
    get value() {
        return this.props.value;
    }
}
exports.LineQuantity = LineQuantity;
//# sourceMappingURL=line-quantity.vo.js.map