import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class CategoryNotFoundException extends DomainException {
  readonly code = 'CATEGORY_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Categoria não encontrada: ${identifier}`
        : 'Categoria não encontrada',
    );
  }
}
