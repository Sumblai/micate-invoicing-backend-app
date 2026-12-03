import { ActivateEstablishmentUseCase } from '../../../application/use-cases/activate-establishment/activate-establishment.use-case.js';
import { CreateEstablishmentUseCase } from '../../../application/use-cases/create-establishment/create-establishment.use-case.js';
import { DeactivateEstablishmentUseCase } from '../../../application/use-cases/deactivate-establishment/deactivate-establishment.use-case.js';
import { ListEstablishmentsUseCase } from '../../../application/use-cases/list-establishments/list-establishments.use-case.js';
import { UpdateEstablishmentUseCase } from '../../../application/use-cases/update-establishment/update-establishment.use-case.js';
import { CreateEstablishmentDto, UpdateEstablishmentDto } from '../dtos/requests/establishment.request.js';
import type { EstablishmentResponse } from '../dtos/responses/establishment.response.js';
export declare class EstablishmentsController {
    private readonly createEstablishment;
    private readonly listEstablishments;
    private readonly updateEstablishment;
    private readonly activateEstablishment;
    private readonly deactivateEstablishment;
    constructor(createEstablishment: CreateEstablishmentUseCase, listEstablishments: ListEstablishmentsUseCase, updateEstablishment: UpdateEstablishmentUseCase, activateEstablishment: ActivateEstablishmentUseCase, deactivateEstablishment: DeactivateEstablishmentUseCase);
    list(): Promise<EstablishmentResponse[]>;
    create(body: CreateEstablishmentDto): Promise<EstablishmentResponse>;
    update(id: string, body: UpdateEstablishmentDto): Promise<EstablishmentResponse>;
    activate(id: string): Promise<EstablishmentResponse>;
    deactivate(id: string): Promise<EstablishmentResponse>;
}
