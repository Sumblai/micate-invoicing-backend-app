"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleStatus = exports.PaymentMethod = void 0;
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["CASH"] = "CASH";
    PaymentMethod["MULTICAIXA"] = "MULTICAIXA";
    PaymentMethod["BANK_TRANSFER"] = "BANK_TRANSFER";
    PaymentMethod["CREDIT"] = "CREDIT";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
var SaleStatus;
(function (SaleStatus) {
    SaleStatus["COMPLETED"] = "COMPLETED";
    SaleStatus["CANCELLED"] = "CANCELLED";
})(SaleStatus || (exports.SaleStatus = SaleStatus = {}));
//# sourceMappingURL=payment-method.enum.js.map