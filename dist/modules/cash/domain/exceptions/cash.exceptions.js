"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidCashMovementException = exports.CashRegisterNotOpenException = exports.CashRegisterAlreadyOpenException = exports.CashRegisterNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class CashRegisterNotFoundException extends domain_exception_js_1.DomainException {
    code = 'CASH_REGISTER_NOT_FOUND';
    constructor() {
        super('Caixa não encontrado');
    }
}
exports.CashRegisterNotFoundException = CashRegisterNotFoundException;
class CashRegisterAlreadyOpenException extends domain_exception_js_1.DomainException {
    code = 'CASH_REGISTER_ALREADY_OPEN';
    constructor() {
        super('Já existe um caixa aberto — feche-o antes de abrir outro');
    }
}
exports.CashRegisterAlreadyOpenException = CashRegisterAlreadyOpenException;
class CashRegisterNotOpenException extends domain_exception_js_1.DomainException {
    code = 'CASH_REGISTER_NOT_OPEN';
    constructor(message = 'O caixa não está aberto') {
        super(message);
    }
}
exports.CashRegisterNotOpenException = CashRegisterNotOpenException;
class InvalidCashMovementException extends domain_exception_js_1.DomainException {
    code = 'INVALID_CASH_MOVEMENT';
    constructor(message) {
        super(message);
    }
}
exports.InvalidCashMovementException = InvalidCashMovementException;
//# sourceMappingURL=cash.exceptions.js.map