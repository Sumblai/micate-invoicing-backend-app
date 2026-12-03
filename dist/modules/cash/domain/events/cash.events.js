"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashMovementRegistered = exports.CashRegisterClosed = exports.CashRegisterOpened = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class CashRegisterOpened extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'CashRegisterOpened';
    aggregateType = 'CashRegister';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.CashRegisterOpened = CashRegisterOpened;
class CashRegisterClosed extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'CashRegisterClosed';
    aggregateType = 'CashRegister';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.CashRegisterClosed = CashRegisterClosed;
class CashMovementRegistered extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'CashMovementRegistered';
    aggregateType = 'CashRegister';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.CashMovementRegistered = CashMovementRegistered;
//# sourceMappingURL=cash.events.js.map