"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesModule = void 0;
const common_1 = require("@nestjs/common");
const create_profile_use_case_js_1 = require("./application/use-cases/create-profile/create-profile.use-case.js");
const find_profile_by_id_use_case_js_1 = require("./application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js");
const list_profiles_use_case_js_1 = require("./application/use-cases/list-profiles/list-profiles.use-case.js");
const profile_repository_js_1 = require("./domain/repositories/profile.repository.js");
const profile_repository_impl_js_1 = require("./infrastructure/persistence/repositories/profile.repository.impl.js");
const profiles_controller_js_1 = require("./presentation/http/controllers/profiles.controller.js");
const profile_policy_js_1 = require("./presentation/http/policies/profile.policy.js");
let ProfilesModule = class ProfilesModule {
};
exports.ProfilesModule = ProfilesModule;
exports.ProfilesModule = ProfilesModule = __decorate([
    (0, common_1.Module)({
        controllers: [profiles_controller_js_1.ProfilesController],
        providers: [
            create_profile_use_case_js_1.CreateProfileUseCase,
            list_profiles_use_case_js_1.ListProfilesUseCase,
            find_profile_by_id_use_case_js_1.FindProfileByIdUseCase,
            profile_repository_impl_js_1.ProfileRepositoryImpl,
            { provide: profile_repository_js_1.PROFILE_REPOSITORY, useExisting: profile_repository_impl_js_1.ProfileRepositoryImpl },
            profile_policy_js_1.ProfilePolicy,
        ],
        exports: [
            profile_repository_js_1.PROFILE_REPOSITORY,
            create_profile_use_case_js_1.CreateProfileUseCase,
            list_profiles_use_case_js_1.ListProfilesUseCase,
            find_profile_by_id_use_case_js_1.FindProfileByIdUseCase,
            profile_policy_js_1.ProfilePolicy,
        ],
    })
], ProfilesModule);
//# sourceMappingURL=profiles.module.js.map