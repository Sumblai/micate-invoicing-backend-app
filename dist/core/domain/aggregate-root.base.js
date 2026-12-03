"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AggregateRoot = void 0;
class AggregateRoot {
    domainEvents = [];
    raise(event) {
        this.domainEvents.push(event);
    }
    pullDomainEvents() {
        const events = [...this.domainEvents];
        this.domainEvents.length = 0;
        return events;
    }
    get pendingDomainEvents() {
        return this.domainEvents.length;
    }
}
exports.AggregateRoot = AggregateRoot;
//# sourceMappingURL=aggregate-root.base.js.map