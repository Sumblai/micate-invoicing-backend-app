"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Establishment = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const establishment_events_js_1 = require("../events/establishment.events.js");
const establishment_code_vo_js_1 = require("../value-objects/establishment-code.vo.js");
class Establishment extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        const establishment = new Establishment({
            companyId: input.companyId,
            code: establishment_code_vo_js_1.EstablishmentCode.create(input.code),
            name: input.name.trim(),
            address: input.address.trim(),
            active: true,
            createdAt: new Date(),
        }, input.id);
        establishment.raise(new establishment_events_js_1.EstablishmentCreated(input.id, {
            code: input.code.trim(),
            name: input.name.trim(),
        }));
        return establishment;
    }
    static rehydrate(props, id) {
        return new Establishment(props, id);
    }
    update(input) {
        const changes = {};
        if (input.name !== undefined) {
            this.props.name = input.name.trim();
            changes['name'] = this.props.name;
        }
        if (input.address !== undefined) {
            this.props.address = input.address.trim();
            changes['address'] = this.props.address;
        }
        if (Object.keys(changes).length === 0)
            return;
        this.raise(new establishment_events_js_1.EstablishmentUpdated(this._id, { changes }));
    }
    activate() {
        if (this.props.active)
            return;
        this.props.active = true;
        this.raise(new establishment_events_js_1.EstablishmentUpdated(this._id, { changes: { active: true } }));
    }
    deactivate() {
        if (!this.props.active)
            return;
        this.props.active = false;
        this.raise(new establishment_events_js_1.EstablishmentUpdated(this._id, { changes: { active: false } }));
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.Establishment = Establishment;
//# sourceMappingURL=establishment.entity.js.map