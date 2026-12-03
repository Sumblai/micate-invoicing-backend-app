import { EventEmitter2 } from '@nestjs/event-emitter';
import type { DomainEventMessage, EventBusPort } from '../../application/ports/event-bus.port.js';
export declare class NestEventBusAdapter implements EventBusPort {
    private readonly emitter;
    constructor(emitter: EventEmitter2);
    publish(message: DomainEventMessage): void;
}
