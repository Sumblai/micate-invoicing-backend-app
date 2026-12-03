import type { DomainEvent } from './domain-event.js';
export declare abstract class AggregateRoot {
    private readonly domainEvents;
    protected raise(event: DomainEvent): void;
    pullDomainEvents(): Array<DomainEvent>;
    get pendingDomainEvents(): number;
}
