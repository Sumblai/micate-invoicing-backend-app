"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var OutboxProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutboxProcessor = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const event_bus_port_js_1 = require("../../application/ports/event-bus.port.js");
const prisma_service_js_1 = require("../persistence/prisma.service.js");
const BATCH_SIZE = 50;
let OutboxProcessor = OutboxProcessor_1 = class OutboxProcessor {
    prisma;
    eventBus;
    logger = new common_1.Logger(OutboxProcessor_1.name);
    processing = false;
    constructor(prisma, eventBus) {
        this.prisma = prisma;
        this.eventBus = eventBus;
    }
    async processPendingEvents() {
        if (this.processing)
            return;
        this.processing = true;
        try {
            const pending = await this.prisma.outboxEvent.findMany({
                where: { publishedOn: null },
                orderBy: { occurredOn: 'asc' },
                take: BATCH_SIZE,
            });
            for (const event of pending) {
                try {
                    await this.eventBus.publish({
                        eventId: event.id,
                        eventName: event.eventType,
                        aggregateType: event.aggregateType,
                        aggregateId: event.aggregateId,
                        occurredOn: event.occurredOn,
                        payload: event.payload,
                    });
                    await this.prisma.outboxEvent.update({
                        where: { id: event.id },
                        data: { publishedOn: new Date(), attempts: { increment: 1 } },
                    });
                }
                catch (error) {
                    const message = error instanceof Error ? error.message : String(error);
                    this.logger.error(`Falha ao publicar evento ${event.eventType} (${event.id}): ${message}`);
                    await this.prisma.outboxEvent.update({
                        where: { id: event.id },
                        data: { attempts: { increment: 1 }, lastError: message },
                    });
                }
            }
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.error(`Falha no processamento do outbox: ${message}`);
        }
        finally {
            this.processing = false;
        }
    }
};
exports.OutboxProcessor = OutboxProcessor;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_10_SECONDS),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OutboxProcessor.prototype, "processPendingEvents", null);
exports.OutboxProcessor = OutboxProcessor = OutboxProcessor_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(event_bus_port_js_1.EVENT_BUS_PORT)),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService, Object])
], OutboxProcessor);
//# sourceMappingURL=outbox.processor.js.map