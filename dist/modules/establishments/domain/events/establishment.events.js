"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentUpdated = exports.EstablishmentCreated = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class EstablishmentCreated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'EstablishmentCreated';
    aggregateType = 'Establishment';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.EstablishmentCreated = EstablishmentCreated;
class EstablishmentUpdated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'EstablishmentUpdated';
    aggregateType = 'Establishment';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.EstablishmentUpdated = EstablishmentUpdated;
//# sourceMappingURL=establishment.events.js.map