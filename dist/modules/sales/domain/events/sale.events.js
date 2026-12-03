"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleCancelled = exports.SaleRegistered = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class SaleRegistered extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'SaleRegistered';
    aggregateType = 'Sale';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.SaleRegistered = SaleRegistered;
class SaleCancelled extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'SaleCancelled';
    aggregateType = 'Sale';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.SaleCancelled = SaleCancelled;
//# sourceMappingURL=sale.events.js.map