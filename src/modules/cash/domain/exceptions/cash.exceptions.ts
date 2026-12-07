import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class CashRegisterNotFoundException extends DomainException {
  readonly code = 'CASH_REGISTER_NOT_FOUND';

  constructor() {
    super('Caixa não encontrado');
  }
}

export class CashRegisterAlreadyOpenException extends DomainException {
  readonly code = 'CASH_REGISTER_ALREADY_OPEN';

  constructor() {
    super('Já existe um caixa aberto — feche-o antes de abrir outro');
  }
}

export class CashRegisterNotOpenException extends DomainException {
  readonly code = 'CASH_REGISTER_NOT_OPEN';

  constructor(message = 'O caixa não está aberto') {
    super(message);
  }
}

export class InvalidCashMovementException extends DomainException {
  readonly code = 'INVALID_CASH_MOVEMENT';

  constructor(message: string) {
    super(message);
  }
}
