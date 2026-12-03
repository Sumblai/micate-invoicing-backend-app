/**
 * Excepção de domínio — base de todas as excepções de negócio.
 *
 * Não conhece HTTP: o DomainExceptionFilter (infraestrutura) traduz o
 * `code` para o status HTTP correspondente.
 */
export abstract class DomainException extends Error {
  /** Código estável de erro de negócio (ex.: "USER_NOT_FOUND"). */
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}
