/** Input do use case CreateUser. */
export interface CreateUserInput {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly profileId: string;
}
