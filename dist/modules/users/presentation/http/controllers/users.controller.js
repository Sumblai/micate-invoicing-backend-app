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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const user_response_mapper_js_1 = require("../../../application/mappers/user-response.mapper.js");
const activate_user_use_case_js_1 = require("../../../application/use-cases/activate-user/activate-user.use-case.js");
const create_user_use_case_js_1 = require("../../../application/use-cases/create-user/create-user.use-case.js");
const deactivate_user_use_case_js_1 = require("../../../application/use-cases/deactivate-user/deactivate-user.use-case.js");
const find_user_by_id_use_case_js_1 = require("../../../application/use-cases/find-user-by-id/find-user-by-id.use-case.js");
const list_users_use_case_js_1 = require("../../../application/use-cases/list-users/list-users.use-case.js");
const set_user_password_use_case_js_1 = require("../../../application/use-cases/set-user-password/set-user-password.use-case.js");
const update_user_use_case_js_1 = require("../../../application/use-cases/update-user/update-user.use-case.js");
const create_user_request_js_1 = require("../dtos/requests/create-user.request.js");
const list_users_request_js_1 = require("../dtos/requests/list-users.request.js");
const update_user_request_js_1 = require("../dtos/requests/update-user.request.js");
const user_policy_js_1 = require("../policies/user.policy.js");
let UsersController = class UsersController {
    createUser;
    listUsers;
    findUserById;
    updateUser;
    setUserPassword;
    activateUser;
    deactivateUser;
    constructor(createUser, listUsers, findUserById, updateUser, setUserPassword, activateUser, deactivateUser) {
        this.createUser = createUser;
        this.listUsers = listUsers;
        this.findUserById = findUserById;
        this.updateUser = updateUser;
        this.setUserPassword = setUserPassword;
        this.activateUser = activateUser;
        this.deactivateUser = deactivateUser;
    }
    async list(query) {
        const users = await this.listUsers.execute({
            search: query.search,
            status: query.status,
            profileId: query.profileId,
        });
        return {
            items: user_response_mapper_js_1.UserResponseMapper.toResponseList(users),
            total: users.length,
        };
    }
    async create(body) {
        const user = await this.createUser.execute(body);
        return user_response_mapper_js_1.UserResponseMapper.toResponse(user);
    }
    async get(id) {
        const user = await this.findUserById.execute(id);
        return user_response_mapper_js_1.UserResponseMapper.toResponse(user);
    }
    async update(id, body) {
        const user = await this.updateUser.execute({ id, changes: body });
        return user_response_mapper_js_1.UserResponseMapper.toResponse(user);
    }
    async setPassword(id, body) {
        await this.setUserPassword.execute({ userId: id, password: body.password });
    }
    async activate(id) {
        const user = await this.activateUser.execute(id);
        return user_response_mapper_js_1.UserResponseMapper.toResponse(user);
    }
    async deactivate(id) {
        const user = await this.deactivateUser.execute(id);
        return user_response_mapper_js_1.UserResponseMapper.toResponse(user);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Get)(),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [list_users_request_js_1.ListUsersQueryDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_request_js_1.CreateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_request_js_1.UpdateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "update", null);
__decorate([
    (0, common_1.Put)(':id/password'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_request_js_1.SetUserPasswordDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "setPassword", null);
__decorate([
    (0, common_1.Post)(':id/activate'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "activate", null);
__decorate([
    (0, common_1.Post)(':id/deactivate'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(user_policy_js_1.UserPolicy, 'manage'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "deactivate", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [create_user_use_case_js_1.CreateUserUseCase,
        list_users_use_case_js_1.ListUsersUseCase,
        find_user_by_id_use_case_js_1.FindUserByIdUseCase,
        update_user_use_case_js_1.UpdateUserUseCase,
        set_user_password_use_case_js_1.SetUserPasswordUseCase,
        activate_user_use_case_js_1.ActivateUserUseCase,
        deactivate_user_use_case_js_1.DeactivateUserUseCase])
], UsersController);
//# sourceMappingURL=users.controller.js.map