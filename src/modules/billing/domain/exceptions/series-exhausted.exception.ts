import { DomainException } from '../../../../core/domain/exceptions/domain-exception.js';

export class SeriesExhaustedException extends DomainException {
  readonly code = 'SERIES_EXHAUSTED';

  constructor(seriesCode: string) {
    super(`A série "${seriesCode}" está esgotada ou fechada`);
  }
}
