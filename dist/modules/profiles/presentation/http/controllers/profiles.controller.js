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
exports.ProfilesController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const profile_response_mapper_js_1 = require("../../../application/mappers/profile-response.mapper.js");
const create_profile_use_case_js_1 = require("../../../application/use-cases/create-profile/create-profile.use-case.js");
const list_profiles_use_case_js_1 = require("../../../application/use-cases/list-profiles/list-profiles.use-case.js");
const create_profile_request_js_1 = require("../dtos/requests/create-profile.request.js");
const profile_policy_js_1 = require("../policies/profile.policy.js");
let ProfilesController = class ProfilesController {
    createProfile;
    listProfiles;
    constructor(createProfile, listProfiles) {
        this.createProfile = createProfile;
        this.listProfiles = listProfiles;
    }
    async list() {
        const profiles = await this.listProfiles.execute();
        return profile_response_mapper_js_1.ProfileResponseMapper.toResponseList(profiles);
    }
    async create(body) {
        const profile = await this.createProfile.execute(body);
        return profile_response_mapper_js_1.ProfileResponseMapper.toResponse(profile);
    }
};
exports.ProfilesController = ProfilesController;
__decorate([
    (0, common_1.Get)(),
    (0, authorization_1.Can)(profile_policy_js_1.ProfilePolicy, 'manage'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProfilesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, authorization_1.Can)(profile_policy_js_1.ProfilePolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_profile_request_js_1.CreateProfileDto]),
    __metadata("design:returntype", Promise)
], ProfilesController.prototype, "create", null);
exports.ProfilesController = ProfilesController = __decorate([
    (0, common_1.Controller)('profiles'),
    __metadata("design:paramtypes", [create_profile_use_case_js_1.CreateProfileUseCase,
        list_profiles_use_case_js_1.ListProfilesUseCase])
], ProfilesController);
//# sourceMappingURL=profiles.controller.js.map