/** Input do use case UpdateUser. */
export interface UpdateUserInput {
  readonly name?: string;
  readonly profileId?: string;
}

export interface UpdateUserCommand {
  readonly id: string;
  readonly changes: UpdateUserInput;
}
