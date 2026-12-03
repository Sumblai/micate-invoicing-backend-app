import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class InsufficientStockException extends DomainException {
  readonly code = 'INSUFFICIENT_STOCK';

  constructor(productId: string, available: number, requested: number) {
    super(
      `Stock insuficiente para o produto ${productId}: disponível ${available}, solicitado ${requested}`,
    );
  }
}
