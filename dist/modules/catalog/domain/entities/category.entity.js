"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
class Category extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new Category({
            companyId: input.companyId,
            name: input.name.trim(),
            description: input.description ?? null,
            createdAt: new Date(),
        }, input.id);
    }
    static rehydrate(props, id) {
        return new Category(props, id);
    }
    rename(name) {
        this.props.name = name.trim();
    }
    changeDescription(description) {
        this.props.description = description;
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.Category = Category;
//# sourceMappingURL=category.entity.js.map