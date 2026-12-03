import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

/**
 * Bloqueio de emissão após 60 dias de falha de comunicação com a AGT
 * (art. 17.º n.º 5 do DP 71/25).
 */
export class AgtCommunicationBlockedException extends DomainException {
  readonly code = 'AGT_COMMUNICATION_BLOCKED';

  constructor() {
    super(
      'Emissão bloqueada: mais de 60 dias sem comunicação com a AGT ' +
        '(art. 17.º do DP 71/25). Contacte o suporte.',
    );
  }
}
