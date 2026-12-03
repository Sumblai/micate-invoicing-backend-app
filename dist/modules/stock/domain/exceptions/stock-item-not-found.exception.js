"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockItemNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class StockItemNotFoundException extends domain_exception_js_1.DomainException {
    code = 'STOCK_ITEM_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Posição de stock não encontrada: ${identifier}`
            : 'Posição de stock não encontrada');
    }
}
exports.StockItemNotFoundException = StockItemNotFoundException;
//# sourceMappingURL=stock-item-not-found.exception.js.map