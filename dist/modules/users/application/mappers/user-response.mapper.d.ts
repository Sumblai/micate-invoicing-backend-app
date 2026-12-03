import type { User } from '../../domain/entities/user.entity.js';
import type { UserResponse } from '../../presentation/http/dtos/responses/user.response.js';
export declare class UserResponseMapper {
    static toResponse(user: User): UserResponse;
    static toResponseList(users: User[]): UserResponse[];
}
