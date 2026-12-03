import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { UserStatus } from '../enums/user-status.enum.js';
import {
  PasswordChanged,
  UserCreated,
  UserUpdated,
  type PasswordChangeOrigin,
} from '../events/user.events.js';
import { UserEmail } from '../value-objects/user-email.vo.js';

export interface UserProps {
  companyId: string;
  name: string;
  email: UserEmail;
  passwordHash: string;
  profileId: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Entidade User (agregado) — utilizador do sistema com o seu perfil.
 *
 * Invariantes:
 * - o hash da palavra-passe nunca sai do agregado/repositório para
 *   respostas ou logs (apenas o AuthUser é exposto);
 * - todas as alterações relevantes levantam eventos de domínio.
 */
export class User extends AggregateRoot {
  private constructor(
    private props: UserProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    companyId: string;
    name: string;
    email: string;
    passwordHash: string;
    profileId: string;
  }): User {
    const email = UserEmail.create(input.email);
    const name = input.name.trim();
    const now = new Date();
    const user = new User(
      {
        companyId: input.companyId,
        name,
        email,
        passwordHash: input.passwordHash,
        profileId: input.profileId,
        status: UserStatus.ACTIVE,
        createdAt: now,
        updatedAt: now,
      },
      input.id,
    );
    user.raise(
      new UserCreated(input.id, {
        companyId: input.companyId,
        name,
        email: email.value,
        profileId: input.profileId,
      }),
    );
    return user;
  }

  /** Reconstrói o agregado a partir da persistência (sem eventos). */
  static rehydrate(props: UserProps, id: string): User {
    return new User(props, id);
  }

  changePassword(
    passwordHash: string,
    origin: PasswordChangeOrigin,
  ): void {
    this.props.passwordHash = passwordHash;
    this.touch();
    this.raise(new PasswordChanged(this._id, { origin }));
  }

  changeProfile(profileId: string): void {
    if (this.props.profileId === profileId) return;
    this.props.profileId = profileId;
    this.touch();
    this.raise(new UserUpdated(this._id, { changes: { profileId } }));
  }

  changeName(name: string): void {
    this.props.name = name.trim();
    this.touch();
    this.raise(new UserUpdated(this._id, { changes: { name: this.props.name } }));
  }

  activate(): void {
    if (this.props.status === UserStatus.ACTIVE) return;
    this.props.status = UserStatus.ACTIVE;
    this.touch();
    this.raise(
      new UserUpdated(this._id, { changes: { status: UserStatus.ACTIVE } }),
    );
  }

  deactivate(): void {
    if (this.props.status === UserStatus.INACTIVE) return;
    this.props.status = UserStatus.INACTIVE;
    this.touch();
    this.raise(
      new UserUpdated(this._id, { changes: { status: UserStatus.INACTIVE } }),
    );
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<UserProps> {
    return this.props;
  }
}
