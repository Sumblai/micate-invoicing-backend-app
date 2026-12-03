/** Input do use case UpdateEstablishment. */
export interface UpdateEstablishmentInput {
  readonly name?: string;
  readonly address?: string;
}

export interface UpdateEstablishmentCommand {
  readonly id: string;
  readonly changes: UpdateEstablishmentInput;
}
