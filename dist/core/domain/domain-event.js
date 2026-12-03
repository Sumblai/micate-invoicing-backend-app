"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseDomainEvent = void 0;
const node_crypto_1 = require("node:crypto");
class BaseDomainEvent {
    eventId = (0, node_crypto_1.randomUUID)();
    occurredOn = new Date();
}
exports.BaseDomainEvent = BaseDomainEvent;
//# sourceMappingURL=domain-event.js.map