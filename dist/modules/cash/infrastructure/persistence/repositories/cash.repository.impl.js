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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashMovementRepositoryProvider = exports.CashRegisterRepositoryProvider = exports.CashMovementRepositoryImpl = exports.CashRegisterRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const cash_register_entity_js_1 = require("../../../domain/entities/cash-register.entity.js");
const cash_repository_js_1 = require("../../../domain/repositories/cash.repository.js");
const cash_register_entity_js_2 = require("../../../domain/entities/cash-register.entity.js");
let CashRegisterRepositoryImpl = class CashRegisterRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findOpen(companyId) {
        const row = await this.prisma.cashRegister.findFirst({
            where: { status: 'OPEN', companyId },
            orderBy: { openedAt: 'desc' },
        });
        return row ? this.toDomain(row) : null;
    }
    async findById(id, companyId) {
        const row = await this.prisma.cashRegister.findFirst({ where: { id, companyId } });
        return row ? this.toDomain(row) : null;
    }
    async save(register, ctx) {
        const tx = ctx.handle;
        const state = register.state;
        const data = {
            companyId: state.companyId,
            status: state.status,
            openedBy: state.openedBy,
            openedAt: state.openedAt,
            openingAmount: state.openingAmount.value,
            closingAmount: state.closingAmount?.value ?? null,
            closedAt: state.closedAt,
            closedBy: state.closedBy,
        };
        await tx.cashRegister.upsert({
            where: { id: register.id },
            create: { id: register.id, ...data },
            update: data,
        });
    }
    toDomain(row) {
        const props = {
            companyId: row.companyId,
            status: row.status,
            openedBy: row.openedBy,
            openedAt: row.openedAt,
            openingAmount: cash_register_entity_js_2.CashAmount.of(Number(row.openingAmount)),
            closingAmount: row.closingAmount === null
                ? null
                : cash_register_entity_js_2.CashAmount.of(Number(row.closingAmount)),
            closedAt: row.closedAt,
            closedBy: row.closedBy,
        };
        return cash_register_entity_js_1.CashRegister.rehydrate(props, row.id);
    }
};
exports.CashRegisterRepositoryImpl = CashRegisterRepositoryImpl;
exports.CashRegisterRepositoryImpl = CashRegisterRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], CashRegisterRepositoryImpl);
let CashMovementRepositoryImpl = class CashMovementRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async save(movement, ctx) {
        const tx = ctx.handle;
        const state = movement.state;
        try {
            await tx.cashMovement.create({
                data: {
                    id: movement.id,
                    companyId: state.companyId,
                    registerId: state.registerId,
                    kind: state.kind,
                    amount: state.amount,
                    description: state.description,
                    referenceId: state.referenceId,
                    userId: state.userId,
                    createdAt: state.createdAt,
                },
            });
        }
        catch (error) {
            if (error?.code === 'P2002')
                return;
            throw error;
        }
    }
    async findRecent(companyId, limit, offset, kind) {
        const rows = await this.prisma.cashMovement.findMany({
            where: { companyId, ...(kind ? { kind } : {}) },
            orderBy: { createdAt: 'desc' },
            take: limit,
            skip: offset,
        });
        return rows.map((row) => this.toDomain(row));
    }
    async sumByKind(companyId, fromDate, toDate) {
        const dateFilter = fromDate || toDate
            ? {
                gte: fromDate,
                lte: toDate,
            }
            : undefined;
        const rows = await this.prisma.cashMovement.groupBy({
            by: ['kind'],
            where: { companyId, ...(dateFilter ? { createdAt: dateFilter } : {}) },
            _sum: { amount: true },
        });
        return rows.map((row) => ({
            kind: row.kind,
            total: Number(row._sum.amount ?? 0),
        }));
    }
    toDomain(row) {
        const props = {
            companyId: row.companyId,
            registerId: row.registerId,
            kind: row.kind,
            amount: Number(row.amount),
            description: row.description,
            referenceId: row.referenceId,
            userId: row.userId,
            createdAt: row.createdAt,
        };
        return cash_repository_js_1.CashMovement.rehydrate(props, row.id);
    }
};
exports.CashMovementRepositoryImpl = CashMovementRepositoryImpl;
exports.CashMovementRepositoryImpl = CashMovementRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], CashMovementRepositoryImpl);
exports.CashRegisterRepositoryProvider = {
    provide: cash_repository_js_1.CASH_REGISTER_REPOSITORY,
    useExisting: CashRegisterRepositoryImpl,
};
exports.CashMovementRepositoryProvider = {
    provide: cash_repository_js_1.CASH_MOVEMENT_REPOSITORY,
    useExisting: CashMovementRepositoryImpl,
};
//# sourceMappingURL=cash.repository.impl.js.map