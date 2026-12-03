import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { UserResponseMapper } from '../../../application/mappers/user-response.mapper.js';
import { ActivateUserUseCase } from '../../../application/use-cases/activate-user/activate-user.use-case.js';
import { CreateUserUseCase } from '../../../application/use-cases/create-user/create-user.use-case.js';
import { DeactivateUserUseCase } from '../../../application/use-cases/deactivate-user/deactivate-user.use-case.js';
import { FindUserByIdUseCase } from '../../../application/use-cases/find-user-by-id/find-user-by-id.use-case.js';
import { ListUsersUseCase } from '../../../application/use-cases/list-users/list-users.use-case.js';
import { SetUserPasswordUseCase } from '../../../application/use-cases/set-user-password/set-user-password.use-case.js';
import { UpdateUserUseCase } from '../../../application/use-cases/update-user/update-user.use-case.js';
import { CreateUserDto } from '../dtos/requests/create-user.request.js';
import { ListUsersQueryDto } from '../dtos/requests/list-users.request.js';
import {
  SetUserPasswordDto,
  UpdateUserDto,
} from '../dtos/requests/update-user.request.js';
import type { UserListResponse } from '../dtos/responses/user-list.response.js';
import type { UserResponse } from '../dtos/responses/user.response.js';
import { UserPolicy } from '../policies/user.policy.js';

/** Gestão de utilizadores (restrita a quem tem users:manage). */
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly listUsers: ListUsersUseCase,
    private readonly findUserById: FindUserByIdUseCase,
    private readonly updateUser: UpdateUserUseCase,
    private readonly setUserPassword: SetUserPasswordUseCase,
    private readonly activateUser: ActivateUserUseCase,
    private readonly deactivateUser: DeactivateUserUseCase,
  ) {}

  @Get()
  @Can(UserPolicy, 'manage')
  async list(@Query() query: ListUsersQueryDto): Promise<UserListResponse> {
    const users = await this.listUsers.execute({
      search: query.search,
      status: query.status,
      profileId: query.profileId,
    });
    return {
      items: UserResponseMapper.toResponseList(users),
      total: users.length,
    };
  }

  @Post()
  @Can(UserPolicy, 'manage')
  async create(@Body() body: CreateUserDto): Promise<UserResponse> {
    const user = await this.createUser.execute(body);
    return UserResponseMapper.toResponse(user);
  }

  @Get(':id')
  @Can(UserPolicy, 'manage')
  async get(@Param('id', ParseUUIDPipe) id: string): Promise<UserResponse> {
    const user = await this.findUserById.execute(id);
    return UserResponseMapper.toResponse(user);
  }

  @Patch(':id')
  @Can(UserPolicy, 'manage')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponse> {
    const user = await this.updateUser.execute({ id, changes: body });
    return UserResponseMapper.toResponse(user);
  }

  @Put(':id/password')
  @HttpCode(200)
  @Can(UserPolicy, 'manage')
  async setPassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: SetUserPasswordDto,
  ): Promise<void> {
    await this.setUserPassword.execute({ userId: id, password: body.password });
  }

  @Post(':id/activate')
  @HttpCode(200)
  @Can(UserPolicy, 'manage')
  async activate(@Param('id', ParseUUIDPipe) id: string): Promise<UserResponse> {
    const user = await this.activateUser.execute(id);
    return UserResponseMapper.toResponse(user);
  }

  @Post(':id/deactivate')
  @HttpCode(200)
  @Can(UserPolicy, 'manage')
  async deactivate(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<UserResponse> {
    const user = await this.deactivateUser.execute(id);
    return UserResponseMapper.toResponse(user);
  }
}
