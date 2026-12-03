"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordHasherService = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
let PasswordHasherService = class PasswordHasherService {
    hasher;
    constructor(hasher) {
        this.hasher = hasher;
    }
    hash(rawPassword) {
        return this.hasher.hash(rawPassword);
    }
    verify(rawPassword, passwordHash) {
        return this.hasher.verify(rawPassword, passwordHash);
    }
    needsRehash(passwordHash) {
        return this.hasher.needsRehash(passwordHash);
    }
};
exports.PasswordHasherService = PasswordHasherService;
exports.PasswordHasherService = PasswordHasherService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [authentication_1.PasswordHasher])
], PasswordHasherService);
//# sourceMappingURL=password-hasher.service.js.map