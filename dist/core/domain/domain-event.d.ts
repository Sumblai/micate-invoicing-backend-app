export interface DomainEvent<TPayload = unknown> {
    readonly eventId: string;
    readonly eventName: string;
    readonly aggregateType: string;
    readonly aggregateId: string;
    readonly occurredOn: Date;
    readonly payload: TPayload;
}
export declare abstract class BaseDomainEvent<TPayload = unknown> implements DomainEvent<TPayload> {
    readonly eventId: string;
    readonly occurredOn: Date;
    abstract readonly eventName: string;
    abstract readonly aggregateType: string;
    abstract readonly aggregateId: string;
    abstract readonly payload: TPayload;
}
