import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { CompanyPolicy } from '../../../../company/index.js';
import { EstablishmentResponseMapper } from '../../../application/mappers/establishment-response.mapper.js';
import { ActivateEstablishmentUseCase } from '../../../application/use-cases/activate-establishment/activate-establishment.use-case.js';
import { CreateEstablishmentUseCase } from '../../../application/use-cases/create-establishment/create-establishment.use-case.js';
import { DeactivateEstablishmentUseCase } from '../../../application/use-cases/deactivate-establishment/deactivate-establishment.use-case.js';
import { ListEstablishmentsUseCase } from '../../../application/use-cases/list-establishments/list-establishments.use-case.js';
import { UpdateEstablishmentUseCase } from '../../../application/use-cases/update-establishment/update-establishment.use-case.js';
import {
  CreateEstablishmentDto,
  UpdateEstablishmentDto,
} from '../dtos/requests/establishment.request.js';
import type { EstablishmentResponse } from '../dtos/responses/establishment.response.js';

/** Estabelecimentos registados na AGT (art. 24.º do DP 71/25). */
@Controller('establishments')
export class EstablishmentsController {
  constructor(
    private readonly createEstablishment: CreateEstablishmentUseCase,
    private readonly listEstablishments: ListEstablishmentsUseCase,
    private readonly updateEstablishment: UpdateEstablishmentUseCase,
    private readonly activateEstablishment: ActivateEstablishmentUseCase,
    private readonly deactivateEstablishment: DeactivateEstablishmentUseCase,
  ) {}

  @Get()
  @Can.Anyone()
  async list(): Promise<EstablishmentResponse[]> {
    const establishments = await this.listEstablishments.execute();
    return EstablishmentResponseMapper.toResponseList(establishments);
  }

  @Post()
  @Can(CompanyPolicy, 'manage')
  async create(
    @Body() body: CreateEstablishmentDto,
  ): Promise<EstablishmentResponse> {
    const establishment = await this.createEstablishment.execute(body);
    return EstablishmentResponseMapper.toResponse(establishment);
  }

  @Patch(':id')
  @Can(CompanyPolicy, 'manage')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateEstablishmentDto,
  ): Promise<EstablishmentResponse> {
    const establishment = await this.updateEstablishment.execute({
      id,
      changes: body,
    });
    return EstablishmentResponseMapper.toResponse(establishment);
  }

  @Post(':id/activate')
  @HttpCode(200)
  @Can(CompanyPolicy, 'manage')
  async activate(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<EstablishmentResponse> {
    const establishment = await this.activateEstablishment.execute(id);
    return EstablishmentResponseMapper.toResponse(establishment);
  }

  @Post(':id/deactivate')
  @HttpCode(200)
  @Can(CompanyPolicy, 'manage')
  async deactivate(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<EstablishmentResponse> {
    const establishment = await this.deactivateEstablishment.execute(id);
    return EstablishmentResponseMapper.toResponse(establishment);
  }
}
