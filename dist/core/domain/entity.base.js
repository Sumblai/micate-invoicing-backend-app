"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Entity = void 0;
class Entity {
    _id;
    constructor(_id) {
        this._id = _id;
    }
    get id() {
        return this._id;
    }
    equals(other) {
        if (other === null || other === undefined)
            return false;
        if (this === other)
            return true;
        return this._id === other._id;
    }
}
exports.Entity = Entity;
//# sourceMappingURL=entity.base.js.map