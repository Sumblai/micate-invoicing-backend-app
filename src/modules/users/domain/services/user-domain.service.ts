import { Injectable } from '@nestjs/common';
import { UserEmail } from '../value-objects/user-email.vo.js';
import { UserPassword } from '../value-objects/user-password.vo.js';

export interface ValidatedCredentials {
  readonly email: UserEmail;
  readonly password: UserPassword;
}

/**
 * Serviço de domínio do utilizador — regras que coordenam vários Value
 * Objects e não pertencem a uma entidade específica.
 */
@Injectable()
export class UserDomainService {
  /** Valida as credenciais de criação/alteração (política de password incluída). */
  validateCredentials(input: {
    email: string;
    password: string;
  }): ValidatedCredentials {
    return {
      email: UserEmail.create(input.email),
      password: UserPassword.create(input.password),
    };
  }
}
