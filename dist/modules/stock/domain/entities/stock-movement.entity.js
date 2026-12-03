"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockMovement = void 0;
const quantity_vo_js_1 = require("../value-objects/quantity.vo.js");
class StockMovement {
    props;
    _id;
    constructor(props, _id) {
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new StockMovement({
            companyId: input.companyId,
            productId: input.productId,
            type: input.type,
            quantity: quantity_vo_js_1.Quantity.positive(input.quantity),
            reason: input.reason ?? null,
            referenceId: input.referenceId ?? null,
            userId: input.userId ?? null,
            createdAt: input.createdAt ?? new Date(),
        }, input.id);
    }
    static rehydrate(props, id) {
        return new StockMovement(props, id);
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.StockMovement = StockMovement;
//# sourceMappingURL=stock-movement.entity.js.map