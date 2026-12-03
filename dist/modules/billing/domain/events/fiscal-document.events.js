"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalDocumentRejected = exports.FiscalDocumentValidated = exports.FiscalDocumentSubmitted = exports.FiscalDocumentIssuedInContingency = exports.FiscalDocumentIssued = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class FiscalDocumentIssued extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'FiscalDocumentIssued';
    aggregateType = 'FiscalDocument';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.FiscalDocumentIssued = FiscalDocumentIssued;
class FiscalDocumentIssuedInContingency extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'FiscalDocumentIssuedInContingency';
    aggregateType = 'FiscalDocument';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.FiscalDocumentIssuedInContingency = FiscalDocumentIssuedInContingency;
class FiscalDocumentSubmitted extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'FiscalDocumentSubmitted';
    aggregateType = 'FiscalDocument';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.FiscalDocumentSubmitted = FiscalDocumentSubmitted;
class FiscalDocumentValidated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'FiscalDocumentValidated';
    aggregateType = 'FiscalDocument';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.FiscalDocumentValidated = FiscalDocumentValidated;
class FiscalDocumentRejected extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'FiscalDocumentRejected';
    aggregateType = 'FiscalDocument';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.FiscalDocumentRejected = FiscalDocumentRejected;
//# sourceMappingURL=fiscal-document.events.js.map