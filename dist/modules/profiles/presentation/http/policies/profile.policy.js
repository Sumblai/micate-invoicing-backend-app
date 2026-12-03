"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilePolicy = void 0;
const authorization_1 = require("@nestjs/authorization");
let ProfilePolicy = class ProfilePolicy {
    before(user) {
        if (user && user.profile.permissions.includes('*'))
            return true;
    }
    manage(user) {
        return !!user && user.profile.permissions.includes('users:manage');
    }
};
exports.ProfilePolicy = ProfilePolicy;
exports.ProfilePolicy = ProfilePolicy = __decorate([
    (0, authorization_1.Policy)()
], ProfilePolicy);
//# sourceMappingURL=profile.policy.js.map