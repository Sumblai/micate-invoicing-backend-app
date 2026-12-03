"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashRegisterAlreadyOpenException = exports.CashRegister = exports.CashAmount = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
const cash_events_js_1 = require("../events/cash.events.js");
const cash_exceptions_js_1 = require("../exceptions/cash.exceptions.js");
Object.defineProperty(exports, "CashRegisterAlreadyOpenException", { enumerable: true, get: function () { return cash_exceptions_js_1.CashRegisterAlreadyOpenException; } });
const cash_movement_kind_enum_js_1 = require("../enums/cash-movement-kind.enum.js");
class CashAmount extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static of(raw) {
        if (!Number.isFinite(raw) || raw < 0) {
            throw new Error(`Valor de caixa inválido: ${raw}`);
        }
        return new CashAmount(Math.round((raw + Number.EPSILON) * 100) / 100);
    }
    get value() {
        return this.props.value;
    }
}
exports.CashAmount = CashAmount;
class CashRegister extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static open(input) {
        const register = new CashRegister({
            companyId: input.companyId,
            status: cash_movement_kind_enum_js_1.CashRegisterStatus.OPEN,
            openedBy: input.openedBy,
            openedAt: new Date(),
            openingAmount: CashAmount.of(input.openingAmount),
            closingAmount: null,
            closedAt: null,
            closedBy: null,
        }, input.id);
        register.raise(new cash_events_js_1.CashRegisterOpened(input.id, {
            companyId: input.companyId,
            openedBy: input.openedBy,
            openingAmount: input.openingAmount,
        }));
        return register;
    }
    static rehydrate(props, id) {
        return new CashRegister(props, id);
    }
    close(input) {
        if (this.props.status === cash_movement_kind_enum_js_1.CashRegisterStatus.CLOSED) {
            throw new cash_exceptions_js_1.CashRegisterNotOpenException();
        }
        this.props.status = cash_movement_kind_enum_js_1.CashRegisterStatus.CLOSED;
        this.props.closingAmount = CashAmount.of(input.closingAmount);
        this.props.closedAt = new Date();
        this.props.closedBy = input.closedBy;
        this.raise(new cash_events_js_1.CashRegisterClosed(this._id, {
            closedBy: input.closedBy,
            closingAmount: input.closingAmount,
            expectedAmount: input.expectedAmount,
        }));
    }
    ensureOpen() {
        if (this.props.status !== cash_movement_kind_enum_js_1.CashRegisterStatus.OPEN) {
            throw new cash_exceptions_js_1.CashRegisterNotOpenException();
        }
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.CashRegister = CashRegister;
//# sourceMappingURL=cash-register.entity.js.map