"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class SaleNotFoundException extends domain_exception_js_1.DomainException {
    code = 'SALE_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Venda não encontrada: ${identifier}`
            : 'Venda não encontrada');
    }
}
exports.SaleNotFoundException = SaleNotFoundException;
//# sourceMappingURL=sale-not-found.exception.js.map