"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Profile = void 0;
const profile_name_vo_js_1 = require("../value-objects/profile-name.vo.js");
class Profile {
    props;
    _id;
    constructor(props, _id) {
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new Profile({
            name: profile_name_vo_js_1.ProfileName.create(input.name),
            description: input.description ?? null,
            permissions: [...input.permissions],
        }, input.id);
    }
    static rehydrate(props, id) {
        return new Profile(props, id);
    }
    rename(name) {
        this.props.name = profile_name_vo_js_1.ProfileName.create(name);
    }
    changeDescription(description) {
        this.props.description = description;
    }
    updatePermissions(permissions) {
        this.props.permissions = [...permissions];
    }
    get id() {
        return this._id;
    }
    get name() {
        return this.props.name.value;
    }
    get description() {
        return this.props.description;
    }
    get permissions() {
        return this.props.permissions;
    }
    get state() {
        return this.props;
    }
}
exports.Profile = Profile;
//# sourceMappingURL=profile.entity.js.map