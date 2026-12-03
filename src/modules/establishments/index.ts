// Módulo Establishments — API pública do módulo.
export { EstablishmentsModule } from './establishments.module.js';

// Domínio
export {
  Establishment,
  type EstablishmentProps,
} from './domain/entities/establishment.entity.js';
export { EstablishmentCode } from './domain/value-objects/establishment-code.vo.js';
export {
  EstablishmentCreated,
  EstablishmentUpdated,
} from './domain/events/establishment.events.js';
export {
  ESTABLISHMENT_REPOSITORY,
  type EstablishmentRepository,
} from './domain/repositories/establishment.repository.js';
export { EstablishmentNotFoundException } from './domain/exceptions/establishment-not-found.exception.js';
export { EstablishmentAlreadyExistsException } from './domain/exceptions/establishment-already-exists.exception.js';

// Application
export { CreateEstablishmentUseCase } from './application/use-cases/create-establishment/create-establishment.use-case.js';
export type { CreateEstablishmentInput } from './application/use-cases/create-establishment/create-establishment.input.js';
export { UpdateEstablishmentUseCase } from './application/use-cases/update-establishment/update-establishment.use-case.js';
export type {
  UpdateEstablishmentInput,
  UpdateEstablishmentCommand,
} from './application/use-cases/update-establishment/update-establishment.input.js';
export { ListEstablishmentsUseCase } from './application/use-cases/list-establishments/list-establishments.use-case.js';
export { ActivateEstablishmentUseCase } from './application/use-cases/activate-establishment/activate-establishment.use-case.js';
export { DeactivateEstablishmentUseCase } from './application/use-cases/deactivate-establishment/deactivate-establishment.use-case.js';
export { EstablishmentResponseMapper } from './application/mappers/establishment-response.mapper.js';

// Presentation
export type { EstablishmentResponse } from './presentation/http/dtos/responses/establishment.response.js';
