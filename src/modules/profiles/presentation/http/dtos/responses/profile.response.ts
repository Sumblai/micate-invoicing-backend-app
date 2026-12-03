/** Response — perfil de permissões. */
export interface ProfileResponse {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly permissions: string[];
}
