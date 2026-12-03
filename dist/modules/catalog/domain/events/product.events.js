"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductUpdated = exports.ProductCreated = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class ProductCreated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'ProductCreated';
    aggregateType = 'Product';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.ProductCreated = ProductCreated;
class ProductUpdated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'ProductUpdated';
    aggregateType = 'Product';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.ProductUpdated = ProductUpdated;
//# sourceMappingURL=product.events.js.map