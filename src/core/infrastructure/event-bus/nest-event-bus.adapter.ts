import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import type {
  DomainEventMessage,
  EventBusPort,
} from '../../application/ports/event-bus.port.js';

/**
 * Event Bus sobre @nestjs/event-emitter.
 * Handlers subscrevem com @OnEvent('<eventName>').
 */
@Injectable()
export class NestEventBusAdapter implements EventBusPort {
  constructor(private readonly emitter: EventEmitter2) {}

  publish(message: DomainEventMessage): void {
    this.emitter.emit(message.eventName, message);
  }
}
