import { ProfileName } from '../value-objects/profile-name.vo.js';

export interface ProfileProps {
  name: ProfileName;
  description: string | null;
  permissions: string[];
}

/**
 * Entidade Profile — perfil de permissões (RBAC).
 *
 * Permissões reconhecidas pelo sistema (exemplos):
 * - `*`              → acesso total
 * - `users:manage`   → gestão de utilizadores e perfis
 * - `audit:view`     → consulta do trilho de auditoria
 * - `company:manage` → configuração da empresa e estabelecimentos
 */
export class Profile {
  private constructor(
    private props: ProfileProps,
    private readonly _id: string,
  ) {}

  static create(input: {
    id: string;
    name: string;
    description?: string | null;
    permissions: string[];
  }): Profile {
    return new Profile(
      {
        name: ProfileName.create(input.name),
        description: input.description ?? null,
        permissions: [...input.permissions],
      },
      input.id,
    );
  }

  /** Reconstrói a entidade a partir da persistência (sem validação de criação). */
  static rehydrate(props: ProfileProps, id: string): Profile {
    return new Profile(props, id);
  }

  rename(name: string): void {
    this.props.name = ProfileName.create(name);
  }

  changeDescription(description: string | null): void {
    this.props.description = description;
  }

  updatePermissions(permissions: string[]): void {
    this.props.permissions = [...permissions];
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this.props.name.value;
  }

  get description(): string | null {
    return this.props.description;
  }

  get permissions(): readonly string[] {
    return this.props.permissions;
  }

  get state(): Readonly<ProfileProps> {
    return this.props;
  }
}
