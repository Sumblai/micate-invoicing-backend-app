import { Global, Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { CLOCK_PORT } from './application/ports/clock.port.js';
import { EVENT_BUS_PORT } from './application/ports/event-bus.port.js';
import { ID_GENERATOR_PORT } from './application/ports/id-generator.port.js';
import { OUTBOX_PORT } from './application/ports/outbox.port.js';
import { UNIT_OF_WORK_PORT } from './application/ports/unit-of-work.port.js';
import { NestEventBusAdapter } from './infrastructure/event-bus/nest-event-bus.adapter.js';
import { SystemClock } from './infrastructure/event-bus/system-clock.js';
import { UuidGenerator } from './infrastructure/event-bus/uuid-generator.js';
import { DomainExceptionFilter } from './infrastructure/http/domain-exception.filter.js';
import { OutboxProcessor } from './infrastructure/outbox/outbox.processor.js';
import { OutboxService } from './infrastructure/outbox/outbox.service.js';
import { PrismaService } from './infrastructure/persistence/prisma.service.js';
import { UnitOfWork } from './infrastructure/persistence/unit-of-work.js';

/**
 * CoreModule — núcleo partilhado (global).
 *
 * Liga as portas da camada de aplicação às implementações de
 * infraestrutura (Dependency Inversion) e disponibiliza-as a todos os
 * módulos de feature:
 *
 * - UNIT_OF_WORK_PORT  → UnitOfWork (Prisma, transacções)
 * - OUTBOX_PORT        → OutboxService (transactional outbox)
 * - EVENT_BUS_PORT     → NestEventBusAdapter (@nestjs/event-emitter)
 * - CLOCK_PORT         → SystemClock
 * - ID_GENERATOR_PORT  → UuidGenerator
 * - PrismaService      → acesso directo à persistência (repositórios)
 */
@Global()
@Module({
  imports: [EventEmitterModule.forRoot(), ScheduleModule.forRoot()],
  providers: [
    PrismaService,
    UnitOfWork,
    OutboxService,
    OutboxProcessor,
    NestEventBusAdapter,
    SystemClock,
    UuidGenerator,
    { provide: APP_FILTER, useClass: DomainExceptionFilter },
    { provide: UNIT_OF_WORK_PORT, useExisting: UnitOfWork },
    { provide: OUTBOX_PORT, useExisting: OutboxService },
    { provide: EVENT_BUS_PORT, useExisting: NestEventBusAdapter },
    { provide: CLOCK_PORT, useExisting: SystemClock },
    { provide: ID_GENERATOR_PORT, useExisting: UuidGenerator },
  ],
  exports: [
    PrismaService,
    UNIT_OF_WORK_PORT,
    OUTBOX_PORT,
    EVENT_BUS_PORT,
    CLOCK_PORT,
    ID_GENERATOR_PORT,
  ],
})
export class CoreModule {}
