import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  StreamableFile,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { FiscalResponseMapper } from '../../../application/mappers/fiscal-response.mapper.js';
import { CheckDocumentStatusUseCase } from '../../../application/use-cases/check-document-status/check-document-status.use-case.js';
import { FindFiscalDocumentByIdUseCase } from '../../../application/use-cases/find-fiscal-document/find-fiscal-document.use-case.js';
import { GenerateSaftUseCase } from '../../../application/use-cases/generate-saft/generate-saft.use-case.js';
import { GetDocumentQrUseCase } from '../../../application/use-cases/get-document-qr/get-document-qr.use-case.js';
import { IssueCreditNoteUseCase } from '../../../application/use-cases/issue-credit-note/issue-credit-note.use-case.js';
import { IssueDocumentUseCase } from '../../../application/use-cases/issue-document/issue-document.use-case.js';
import { ListFiscalDocumentsUseCase } from '../../../application/use-cases/list-fiscal-documents/list-fiscal-documents.use-case.js';
import { ListFiscalSeriesUseCase } from '../../../application/use-cases/list-fiscal-series/list-fiscal-series.use-case.js';
import { RequestFiscalSeriesUseCase } from '../../../application/use-cases/request-fiscal-series/request-fiscal-series.use-case.js';
import { SubmitPendingDocumentsUseCase } from '../../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js';
import { AgtDocumentStatus, DocumentType } from '../../../domain/enums/document-type.enum.js';
import {
  IssueCreditNoteDto,
  IssueDocumentDto,
  RequestFiscalSeriesDto,
} from '../dtos/requests/fiscal-document.request.js';
import type {
  FiscalDocumentResponse,
  FiscalSeriesResponse,
} from '../dtos/responses/fiscal-document.response.js';
import { BillingPolicy } from '../policies/billing.policy.js';

/** Query — filtros de documentos fiscais. */
class ListDocumentsQueryDto {
  @IsOptional()
  @IsEnum(DocumentType)
  documentType?: DocumentType;

  @IsOptional()
  @IsEnum(AgtDocumentStatus)
  agtStatus?: AgtDocumentStatus;

  @IsOptional()
  @IsUUID()
  saleId?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  fromDate?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  toDate?: Date;
}

/** Motor de facturação e conformidade fiscal (AGT). */
@Controller('billing')
export class BillingController {
  constructor(
    private readonly issueDocument: IssueDocumentUseCase,
    private readonly issueCreditNote: IssueCreditNoteUseCase,
    private readonly findDocument: FindFiscalDocumentByIdUseCase,
    private readonly listDocuments: ListFiscalDocumentsUseCase,
    private readonly getDocumentQr: GetDocumentQrUseCase,
    private readonly requestSeries: RequestFiscalSeriesUseCase,
    private readonly listSeries: ListFiscalSeriesUseCase,
    private readonly submitPending: SubmitPendingDocumentsUseCase,
    private readonly checkStatus: CheckDocumentStatusUseCase,
    private readonly generateSaft: GenerateSaftUseCase,
  ) {}

  // ---- Documentos fiscais ----------------------------------------------

  @Get('documents')
  @Can.Anyone()
  async list(
    @Query() query: ListDocumentsQueryDto,
  ): Promise<FiscalDocumentResponse[]> {
    const documents = await this.listDocuments.execute({
      documentType: query.documentType,
      agtStatus: query.agtStatus,
      saleId: query.saleId,
      fromDate: query.fromDate,
      toDate: query.toDate,
    });
    return FiscalResponseMapper.toResponseList(documents);
  }

  @Post('documents')
  @Can(BillingPolicy, 'manage')
  async issue(@Body() body: IssueDocumentDto): Promise<FiscalDocumentResponse> {
    const document = await this.issueDocument.execute(body);
    return FiscalResponseMapper.toResponse(document);
  }

  @Post('documents/credit-note')
  @Can(BillingPolicy, 'manage')
  async creditNote(
    @Body() body: IssueCreditNoteDto,
  ): Promise<FiscalDocumentResponse> {
    const document = await this.issueCreditNote.execute(body);
    return FiscalResponseMapper.toResponse(document);
  }

  @Post('documents/check-status')
  @HttpCode(200)
  @Can(BillingPolicy, 'manage')
  checkDocumentStatus() {
    return this.checkStatus.execute();
  }

  @Post('documents/submit-pending')
  @HttpCode(200)
  @Can(BillingPolicy, 'manage')
  submitPendingDocuments() {
    return this.submitPending.execute();
  }

  @Get('documents/:id')
  @Can.Anyone()
  async getDocument(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<FiscalDocumentResponse> {
    const document = await this.findDocument.execute(id);
    return FiscalResponseMapper.toResponse(document);
  }

  /** QR Code do documento (PNG 350×350 — Anexo III do DE 683/25). */
  @Get('documents/:id/qr')
  @Can.Anyone()
  @Header('Content-Type', 'image/png')
  async getDocumentQrCode(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<StreamableFile> {
    const result = await this.getDocumentQr.execute(id);
    return new StreamableFile(result.png);
  }

  // ---- Séries fiscais ---------------------------------------------------

  @Get('series')
  @Can.Anyone()
  async listFiscalSeries(): Promise<FiscalSeriesResponse[]> {
    const series = await this.listSeries.execute();
    return FiscalResponseMapper.toSeriesResponseList(series);
  }

  @Post('series')
  @Can(BillingPolicy, 'manage')
  async requestFiscalSeries(
    @Body() body: RequestFiscalSeriesDto,
  ): Promise<FiscalSeriesResponse> {
    const result = await this.requestSeries.execute(body);
    return FiscalResponseMapper.toSeriesResponse(result.series);
  }

  // ---- SAF-T (AO) -------------------------------------------------------

  @Get('saft/:kind')
  @Can(BillingPolicy, 'manage')
  @Header('Content-Type', 'application/xml; charset=utf-8')
  async generateSaftFile(
    @Param('kind') kind: 'inventory' | 'invoicing',
    @Query('year') year?: string,
  ): Promise<StreamableFile> {
    const result = await this.generateSaft.execute({
      kind,
      year: year ? Number(year) : undefined,
    });
    return new StreamableFile(Buffer.from(result.xml, 'utf8'), {
      type: 'application/xml; charset=utf-8',
      disposition: `attachment; filename="${result.filename}"`,
    });
  }
}
