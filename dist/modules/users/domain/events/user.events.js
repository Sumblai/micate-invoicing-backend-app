"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserUpdated = exports.PasswordChanged = exports.UserCreated = void 0;
const domain_event_js_1 = require("../../../../core/domain/domain-event.js");
class UserCreated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'UserCreated';
    aggregateType = 'User';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.UserCreated = UserCreated;
class PasswordChanged extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'PasswordChanged';
    aggregateType = 'User';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.PasswordChanged = PasswordChanged;
class UserUpdated extends domain_event_js_1.BaseDomainEvent {
    aggregateId;
    payload;
    eventName = 'UserUpdated';
    aggregateType = 'User';
    constructor(aggregateId, payload) {
        super();
        this.aggregateId = aggregateId;
        this.payload = payload;
    }
}
exports.UserUpdated = UserUpdated;
//# sourceMappingURL=user.events.js.map