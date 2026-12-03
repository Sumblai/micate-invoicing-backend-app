"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashResponseMapper = void 0;
class CashResponseMapper {
    static toRegisterResponse(register) {
        const state = register.state;
        return {
            id: register.id,
            status: state.status,
            openedBy: state.openedBy,
            openedAt: state.openedAt,
            openingAmount: state.openingAmount.value,
            closingAmount: state.closingAmount?.value ?? null,
            closedAt: state.closedAt,
            closedBy: state.closedBy,
        };
    }
    static toMovementResponse(movement) {
        const state = movement.state;
        return {
            id: movement.id,
            registerId: state.registerId,
            kind: state.kind,
            amount: state.amount,
            description: state.description,
            referenceId: state.referenceId,
            userId: state.userId,
            createdAt: state.createdAt,
        };
    }
    static toMovementResponseList(movements) {
        return movements.map((movement) => this.toMovementResponse(movement));
    }
}
exports.CashResponseMapper = CashResponseMapper;
//# sourceMappingURL=cash-response.mapper.js.map