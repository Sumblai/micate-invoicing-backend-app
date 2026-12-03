"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OUTBOUND_TYPES = exports.INBOUND_TYPES = exports.MovementType = void 0;
var MovementType;
(function (MovementType) {
    MovementType["PURCHASE_IN"] = "PURCHASE_IN";
    MovementType["SALE_OUT"] = "SALE_OUT";
    MovementType["ADJUSTMENT_IN"] = "ADJUSTMENT_IN";
    MovementType["ADJUSTMENT_OUT"] = "ADJUSTMENT_OUT";
    MovementType["RETURN_IN"] = "RETURN_IN";
    MovementType["RETURN_OUT"] = "RETURN_OUT";
})(MovementType || (exports.MovementType = MovementType = {}));
exports.INBOUND_TYPES = new Set([
    MovementType.PURCHASE_IN,
    MovementType.ADJUSTMENT_IN,
    MovementType.RETURN_IN,
]);
exports.OUTBOUND_TYPES = new Set([
    MovementType.SALE_OUT,
    MovementType.ADJUSTMENT_OUT,
    MovementType.RETURN_OUT,
]);
//# sourceMappingURL=movement-type.enum.js.map