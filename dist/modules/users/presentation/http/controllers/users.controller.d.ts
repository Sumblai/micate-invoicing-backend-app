import { ActivateUserUseCase } from '../../../application/use-cases/activate-user/activate-user.use-case.js';
import { CreateUserUseCase } from '../../../application/use-cases/create-user/create-user.use-case.js';
import { DeactivateUserUseCase } from '../../../application/use-cases/deactivate-user/deactivate-user.use-case.js';
import { FindUserByIdUseCase } from '../../../application/use-cases/find-user-by-id/find-user-by-id.use-case.js';
import { ListUsersUseCase } from '../../../application/use-cases/list-users/list-users.use-case.js';
import { SetUserPasswordUseCase } from '../../../application/use-cases/set-user-password/set-user-password.use-case.js';
import { UpdateUserUseCase } from '../../../application/use-cases/update-user/update-user.use-case.js';
import { CreateUserDto } from '../dtos/requests/create-user.request.js';
import { ListUsersQueryDto } from '../dtos/requests/list-users.request.js';
import { SetUserPasswordDto, UpdateUserDto } from '../dtos/requests/update-user.request.js';
import type { UserListResponse } from '../dtos/responses/user-list.response.js';
import type { UserResponse } from '../dtos/responses/user.response.js';
export declare class UsersController {
    private readonly createUser;
    private readonly listUsers;
    private readonly findUserById;
    private readonly updateUser;
    private readonly setUserPassword;
    private readonly activateUser;
    private readonly deactivateUser;
    constructor(createUser: CreateUserUseCase, listUsers: ListUsersUseCase, findUserById: FindUserByIdUseCase, updateUser: UpdateUserUseCase, setUserPassword: SetUserPasswordUseCase, activateUser: ActivateUserUseCase, deactivateUser: DeactivateUserUseCase);
    list(query: ListUsersQueryDto): Promise<UserListResponse>;
    create(body: CreateUserDto): Promise<UserResponse>;
    get(id: string): Promise<UserResponse>;
    update(id: string, body: UpdateUserDto): Promise<UserResponse>;
    setPassword(id: string, body: SetUserPasswordDto): Promise<void>;
    activate(id: string): Promise<UserResponse>;
    deactivate(id: string): Promise<UserResponse>;
}
