"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const user_status_enum_js_1 = require("../enums/user-status.enum.js");
const user_events_js_1 = require("../events/user.events.js");
const user_email_vo_js_1 = require("../value-objects/user-email.vo.js");
class User extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        const email = user_email_vo_js_1.UserEmail.create(input.email);
        const name = input.name.trim();
        const now = new Date();
        const user = new User({
            companyId: input.companyId,
            name,
            email,
            passwordHash: input.passwordHash,
            profileId: input.profileId,
            status: user_status_enum_js_1.UserStatus.ACTIVE,
            createdAt: now,
            updatedAt: now,
        }, input.id);
        user.raise(new user_events_js_1.UserCreated(input.id, {
            companyId: input.companyId,
            name,
            email: email.value,
            profileId: input.profileId,
        }));
        return user;
    }
    static rehydrate(props, id) {
        return new User(props, id);
    }
    changePassword(passwordHash, origin) {
        this.props.passwordHash = passwordHash;
        this.touch();
        this.raise(new user_events_js_1.PasswordChanged(this._id, { origin }));
    }
    changeProfile(profileId) {
        if (this.props.profileId === profileId)
            return;
        this.props.profileId = profileId;
        this.touch();
        this.raise(new user_events_js_1.UserUpdated(this._id, { changes: { profileId } }));
    }
    changeName(name) {
        this.props.name = name.trim();
        this.touch();
        this.raise(new user_events_js_1.UserUpdated(this._id, { changes: { name: this.props.name } }));
    }
    activate() {
        if (this.props.status === user_status_enum_js_1.UserStatus.ACTIVE)
            return;
        this.props.status = user_status_enum_js_1.UserStatus.ACTIVE;
        this.touch();
        this.raise(new user_events_js_1.UserUpdated(this._id, { changes: { status: user_status_enum_js_1.UserStatus.ACTIVE } }));
    }
    deactivate() {
        if (this.props.status === user_status_enum_js_1.UserStatus.INACTIVE)
            return;
        this.props.status = user_status_enum_js_1.UserStatus.INACTIVE;
        this.touch();
        this.raise(new user_events_js_1.UserUpdated(this._id, { changes: { status: user_status_enum_js_1.UserStatus.INACTIVE } }));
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
exports.User = User;
//# sourceMappingURL=user.entity.js.map