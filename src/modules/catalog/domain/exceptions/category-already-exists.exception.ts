import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class CategoryAlreadyExistsException extends DomainException {
  readonly code = 'CATEGORY_ALREADY_EXISTS';

  constructor(name: string) {
    super(`Já existe uma categoria com o nome "${name}"`);
  }
}
