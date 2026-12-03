"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyConfigured = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class CompanyConfigured extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'CompanyConfigured';
    aggregateType = 'Company';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.CompanyConfigured = CompanyConfigured;
//# sourceMappingURL=company.events.js.map