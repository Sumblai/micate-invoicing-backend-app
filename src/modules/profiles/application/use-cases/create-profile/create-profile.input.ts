/** Input do use case CreateProfile. */
export interface CreateProfileInput {
  readonly name: string;
  readonly description?: string;
  readonly permissions: string[];
}
