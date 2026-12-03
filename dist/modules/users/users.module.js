"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const profiles_module_js_1 = require("../profiles/profiles.module.js");
const password_hasher_interface_js_1 = require("./application/interfaces/password-hasher.interface.js");
const activate_user_use_case_js_1 = require("./application/use-cases/activate-user/activate-user.use-case.js");
const create_user_use_case_js_1 = require("./application/use-cases/create-user/create-user.use-case.js");
const deactivate_user_use_case_js_1 = require("./application/use-cases/deactivate-user/deactivate-user.use-case.js");
const find_user_by_email_use_case_js_1 = require("./application/use-cases/find-user-by-email/find-user-by-email.use-case.js");
const find_user_by_id_use_case_js_1 = require("./application/use-cases/find-user-by-id/find-user-by-id.use-case.js");
const list_users_use_case_js_1 = require("./application/use-cases/list-users/list-users.use-case.js");
const set_user_password_use_case_js_1 = require("./application/use-cases/set-user-password/set-user-password.use-case.js");
const update_user_use_case_js_1 = require("./application/use-cases/update-user/update-user.use-case.js");
const user_repository_js_1 = require("./domain/repositories/user.repository.js");
const user_domain_service_js_1 = require("./domain/services/user-domain.service.js");
const password_hasher_service_js_1 = require("./infrastructure/services/password-hasher.service.js");
const user_repository_impl_js_1 = require("./infrastructure/persistence/repositories/user.repository.impl.js");
const users_controller_js_1 = require("./presentation/http/controllers/users.controller.js");
const user_policy_js_1 = require("./presentation/http/policies/user.policy.js");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [profiles_module_js_1.ProfilesModule],
        controllers: [users_controller_js_1.UsersController],
        providers: [
            create_user_use_case_js_1.CreateUserUseCase,
            update_user_use_case_js_1.UpdateUserUseCase,
            find_user_by_id_use_case_js_1.FindUserByIdUseCase,
            find_user_by_email_use_case_js_1.FindUserByEmailUseCase,
            list_users_use_case_js_1.ListUsersUseCase,
            activate_user_use_case_js_1.ActivateUserUseCase,
            deactivate_user_use_case_js_1.DeactivateUserUseCase,
            set_user_password_use_case_js_1.SetUserPasswordUseCase,
            user_domain_service_js_1.UserDomainService,
            user_repository_impl_js_1.UserRepositoryImpl,
            { provide: user_repository_js_1.USER_REPOSITORY, useExisting: user_repository_impl_js_1.UserRepositoryImpl },
            password_hasher_service_js_1.PasswordHasherService,
            { provide: password_hasher_interface_js_1.PASSWORD_HASHER_PORT, useExisting: password_hasher_service_js_1.PasswordHasherService },
            user_policy_js_1.UserPolicy,
        ],
        exports: [
            user_repository_js_1.USER_REPOSITORY,
            password_hasher_interface_js_1.PASSWORD_HASHER_PORT,
            user_domain_service_js_1.UserDomainService,
            create_user_use_case_js_1.CreateUserUseCase,
            find_user_by_id_use_case_js_1.FindUserByIdUseCase,
            find_user_by_email_use_case_js_1.FindUserByEmailUseCase,
            list_users_use_case_js_1.ListUsersUseCase,
            user_policy_js_1.UserPolicy,
        ],
    })
], UsersModule);
//# sourceMappingURL=users.module.js.map