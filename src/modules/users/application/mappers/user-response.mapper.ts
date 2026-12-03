import type { User } from '../../domain/entities/user.entity.js';
import type { UserResponse } from '../../presentation/http/dtos/responses/user.response.js';

/** Mapper — entidade User → resposta da API (o hash nunca é exposto). */
export class UserResponseMapper {
  static toResponse(user: User): UserResponse {
    const state = user.state;
    return {
      id: user.id,
      name: state.name,
      email: state.email.value,
      status: state.status,
      profileId: state.profileId,
      createdAt: state.createdAt,
      updatedAt: state.updatedAt,
    };
  }

  static toResponseList(users: User[]): UserResponse[] {
    return users.map((user) => this.toResponse(user));
  }
}
