import { type EventBusPort } from '../../application/ports/event-bus.port.js';
import { PrismaService } from '../persistence/prisma.service.js';
export declare class OutboxProcessor {
    private readonly prisma;
    private readonly eventBus;
    private readonly logger;
    private processing;
    constructor(prisma: PrismaService, eventBus: EventBusPort);
    processPendingEvents(): Promise<void>;
}
