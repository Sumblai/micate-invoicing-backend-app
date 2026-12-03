"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InsufficientStockException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class InsufficientStockException extends domain_exception_js_1.DomainException {
    code = 'INSUFFICIENT_STOCK';
    constructor(productId, available, requested) {
        super(`Stock insuficiente para o produto ${productId}: disponível ${available}, solicitado ${requested}`);
    }
}
exports.InsufficientStockException = InsufficientStockException;
//# sourceMappingURL=insufficient-stock.exception.js.map