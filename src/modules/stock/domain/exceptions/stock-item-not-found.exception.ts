import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class StockItemNotFoundException extends DomainException {
  readonly code = 'STOCK_ITEM_NOT_FOUND';

  constructor(identifier?: string) {
    super(
      identifier
        ? `Posição de stock não encontrada: ${identifier}`
        : 'Posição de stock não encontrada',
    );
  }
}
