"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashMovement = exports.CASH_MOVEMENT_REPOSITORY = exports.CASH_REGISTER_REPOSITORY = void 0;
exports.CASH_REGISTER_REPOSITORY = 'CASH_REGISTER_REPOSITORY';
exports.CASH_MOVEMENT_REPOSITORY = 'CASH_MOVEMENT_REPOSITORY';
class CashMovement {
    props;
    _id;
    constructor(props, _id) {
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new CashMovement({
            companyId: input.companyId,
            registerId: input.registerId,
            kind: input.kind,
            amount: Math.round((input.amount + Number.EPSILON) * 100) / 100,
            description: input.description.trim(),
            referenceId: input.referenceId ?? null,
            userId: input.userId ?? null,
            createdAt: input.createdAt ?? new Date(),
        }, input.id);
    }
    static rehydrate(props, id) {
        return new CashMovement(props, id);
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.CashMovement = CashMovement;
//# sourceMappingURL=cash.repository.js.map