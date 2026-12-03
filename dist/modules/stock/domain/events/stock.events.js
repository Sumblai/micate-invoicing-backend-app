"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LowStockDetected = exports.StockLevelChanged = exports.StockMovementRegistered = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class StockMovementRegistered extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'StockMovementRegistered';
    aggregateType = 'StockItem';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.StockMovementRegistered = StockMovementRegistered;
class StockLevelChanged extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'StockLevelChanged';
    aggregateType = 'StockItem';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.StockLevelChanged = StockLevelChanged;
class LowStockDetected extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'LowStockDetected';
    aggregateType = 'StockItem';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.LowStockDetected = LowStockDetected;
//# sourceMappingURL=stock.events.js.map