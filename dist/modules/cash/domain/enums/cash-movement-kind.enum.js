"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashRegisterStatus = exports.CashMovementKind = void 0;
var CashMovementKind;
(function (CashMovementKind) {
    CashMovementKind["EXPENSE"] = "EXPENSE";
    CashMovementKind["REVENUE"] = "REVENUE";
    CashMovementKind["CASH_IN"] = "CASH_IN";
    CashMovementKind["CASH_OUT"] = "CASH_OUT";
    CashMovementKind["SALE_IN"] = "SALE_IN";
})(CashMovementKind || (exports.CashMovementKind = CashMovementKind = {}));
var CashRegisterStatus;
(function (CashRegisterStatus) {
    CashRegisterStatus["OPEN"] = "OPEN";
    CashRegisterStatus["CLOSED"] = "CLOSED";
})(CashRegisterStatus || (exports.CashRegisterStatus = CashRegisterStatus = {}));
//# sourceMappingURL=cash-movement-kind.enum.js.map