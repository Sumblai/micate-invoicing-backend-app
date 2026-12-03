"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidSaleException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class InvalidSaleException extends domain_exception_js_1.DomainException {
    code = 'INVALID_SALE';
    constructor(message) {
        super(message);
    }
}
exports.InvalidSaleException = InvalidSaleException;
//# sourceMappingURL=invalid-sale.exception.js.map