"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockItem = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const movement_type_enum_js_1 = require("../enums/movement-type.enum.js");
const stock_events_js_1 = require("../events/stock.events.js");
const insufficient_stock_exception_js_1 = require("../exceptions/insufficient-stock.exception.js");
const quantity_vo_js_1 = require("../value-objects/quantity.vo.js");
class StockItem extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new StockItem({
            companyId: input.companyId,
            productId: input.productId,
            quantity: quantity_vo_js_1.Quantity.of(0),
            minQuantity: quantity_vo_js_1.Quantity.of(input.minQuantity ?? 0),
            updatedAt: new Date(),
        }, input.id);
    }
    static rehydrate(props, id) {
        return new StockItem(props, id);
    }
    applyMovement(type, quantity) {
        if (movement_type_enum_js_1.INBOUND_TYPES.has(type)) {
            this.setQuantity(this.props.quantity.value + quantity.value);
        }
        else if (movement_type_enum_js_1.OUTBOUND_TYPES.has(type)) {
            if (quantity.value > this.props.quantity.value) {
                throw new insufficient_stock_exception_js_1.InsufficientStockException(this.props.productId, this.props.quantity.value, quantity.value);
            }
            this.setQuantity(this.props.quantity.value - quantity.value);
        }
        this.raise(new stock_events_js_1.StockMovementRegistered(this._id, {
            productId: this.props.productId,
            type,
            quantity: quantity.value,
            resultingQuantity: this.props.quantity.value,
        }));
        return this.props.quantity.value;
    }
    adjustTo(countedQuantity) {
        this.setQuantity(countedQuantity.value);
        return this.props.quantity.value;
    }
    setMinQuantity(minQuantity) {
        this.props.minQuantity = minQuantity;
        this.touch();
        this.raiseLowStockIfBelowMinimum();
    }
    setQuantity(value) {
        this.props.quantity = quantity_vo_js_1.Quantity.of(value);
        this.touch();
        this.raise(new stock_events_js_1.StockLevelChanged(this._id, {
            productId: this.props.productId,
            quantity: value,
        }));
        this.raiseLowStockIfBelowMinimum();
    }
    raiseLowStockIfBelowMinimum() {
        if (this.props.quantity.value <= this.props.minQuantity.value) {
            this.raise(new stock_events_js_1.LowStockDetected(this._id, {
                productId: this.props.productId,
                quantity: this.props.quantity.value,
                minQuantity: this.props.minQuantity.value,
            }));
        }
    }
    touch() {
        this.props.updatedAt = new Date();
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.StockItem = StockItem;
//# sourceMappingURL=stock-item.entity.js.map