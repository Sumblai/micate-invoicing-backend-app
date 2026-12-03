"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const event_emitter_1 = require("@nestjs/event-emitter");
const schedule_1 = require("@nestjs/schedule");
const clock_port_js_1 = require("./application/ports/clock.port.js");
const event_bus_port_js_1 = require("./application/ports/event-bus.port.js");
const id_generator_port_js_1 = require("./application/ports/id-generator.port.js");
const outbox_port_js_1 = require("./application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("./application/ports/unit-of-work.port.js");
const nest_event_bus_adapter_js_1 = require("./infrastructure/event-bus/nest-event-bus.adapter.js");
const system_clock_js_1 = require("./infrastructure/event-bus/system-clock.js");
const uuid_generator_js_1 = require("./infrastructure/event-bus/uuid-generator.js");
const domain_exception_filter_js_1 = require("./infrastructure/http/domain-exception.filter.js");
const outbox_processor_js_1 = require("./infrastructure/outbox/outbox.processor.js");
const outbox_service_js_1 = require("./infrastructure/outbox/outbox.service.js");
const prisma_service_js_1 = require("./infrastructure/persistence/prisma.service.js");
const unit_of_work_js_1 = require("./infrastructure/persistence/unit-of-work.js");
let CoreModule = class CoreModule {
};
exports.CoreModule = CoreModule;
exports.CoreModule = CoreModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [event_emitter_1.EventEmitterModule.forRoot(), schedule_1.ScheduleModule.forRoot()],
        providers: [
            prisma_service_js_1.PrismaService,
            unit_of_work_js_1.UnitOfWork,
            outbox_service_js_1.OutboxService,
            outbox_processor_js_1.OutboxProcessor,
            nest_event_bus_adapter_js_1.NestEventBusAdapter,
            system_clock_js_1.SystemClock,
            uuid_generator_js_1.UuidGenerator,
            { provide: core_1.APP_FILTER, useClass: domain_exception_filter_js_1.DomainExceptionFilter },
            { provide: unit_of_work_port_js_1.UNIT_OF_WORK_PORT, useExisting: unit_of_work_js_1.UnitOfWork },
            { provide: outbox_port_js_1.OUTBOX_PORT, useExisting: outbox_service_js_1.OutboxService },
            { provide: event_bus_port_js_1.EVENT_BUS_PORT, useExisting: nest_event_bus_adapter_js_1.NestEventBusAdapter },
            { provide: clock_port_js_1.CLOCK_PORT, useExisting: system_clock_js_1.SystemClock },
            { provide: id_generator_port_js_1.ID_GENERATOR_PORT, useExisting: uuid_generator_js_1.UuidGenerator },
        ],
        exports: [
            prisma_service_js_1.PrismaService,
            unit_of_work_port_js_1.UNIT_OF_WORK_PORT,
            outbox_port_js_1.OUTBOX_PORT,
            event_bus_port_js_1.EVENT_BUS_PORT,
            clock_port_js_1.CLOCK_PORT,
            id_generator_port_js_1.ID_GENERATOR_PORT,
        ],
    })
], CoreModule);
//# sourceMappingURL=core.module.js.map