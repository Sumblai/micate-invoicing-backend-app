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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProfileUseCase = void 0;
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const profile_entity_js_1 = require("../../../domain/entities/profile.entity.js");
const profile_already_exists_exception_js_1 = require("../../../domain/exceptions/profile-already-exists.exception.js");
const profile_repository_js_1 = require("../../../domain/repositories/profile.repository.js");
let CreateProfileUseCase = class CreateProfileUseCase {
    profiles;
    ids;
    constructor(profiles, ids) {
        this.profiles = profiles;
        this.ids = ids;
    }
    async execute(input) {
        const existing = await this.profiles.findByName(input.name.trim());
        if (existing) {
            throw new profile_already_exists_exception_js_1.ProfileAlreadyExistsException(input.name.trim());
        }
        const profile = profile_entity_js_1.Profile.create({
            id: this.ids.generate(),
            name: input.name,
            description: input.description ?? null,
            permissions: input.permissions,
        });
        await this.profiles.save(profile);
        return profile;
    }
};
exports.CreateProfileUseCase = CreateProfileUseCase;
exports.CreateProfileUseCase = CreateProfileUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(profile_repository_js_1.PROFILE_REPOSITORY)),
    __param(1, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object])
], CreateProfileUseCase);
//# sourceMappingURL=create-profile.use-case.js.map