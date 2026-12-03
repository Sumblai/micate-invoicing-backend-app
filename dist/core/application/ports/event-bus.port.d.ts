export declare const EVENT_BUS_PORT = "EVENT_BUS_PORT";
export interface DomainEventMessage {
    readonly eventId: string;
    readonly eventName: string;
    readonly aggregateType: string;
    readonly aggregateId: string;
    readonly occurredOn: Date;
    readonly payload: unknown;
}
export interface EventBusPort {
    publish(message: DomainEventMessage): void | Promise<void>;
}
