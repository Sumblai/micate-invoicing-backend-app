import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import {
  AgtDocumentStatus,
  DocumentStatus,
  IssuanceMode,
} from '../enums/document-type.enum.js';
import {
  FiscalDocumentIssued,
  FiscalDocumentIssuedInContingency,
  FiscalDocumentRejected,
  FiscalDocumentSubmitted,
  FiscalDocumentValidated,
} from '../events/fiscal-document.events.js';
import { DocumentNo } from '../value-objects/document-no.vo.js';

export interface FiscalDocumentLineProps {
  lineNumber: number;
  productCode: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxType: string;
  taxPercentage: number;
  taxExemptionCode: string | null;
  taxExemptionReason: string | null;
  discountAmount: number;
  netAmount: number;
  taxAmount: number;
}

export interface FiscalDocumentProps {
  seriesId: string;
  documentType: string;
  documentNo: DocumentNo;
  documentStatus: DocumentStatus;
  rejectedDocumentNo: string | null;
  saleId: string | null;
  companyId: string;
  establishmentNumber: string;
  customerTaxID: string;
  customerCountry: string;
  customerName: string;
  documentDate: Date;
  lines: FiscalDocumentLineProps[];
  netTotal: number;
  taxPayable: number;
  grossTotal: number;
  reason: string | null;
  referenceDocumentNo: string | null;
  previousHash: string | null;
  hash: string;
  jwsDocumentSignature: string;
  issuanceMode: IssuanceMode;
  submissionUuid: string | null;
  requestId: string | null;
  agtStatus: AgtDocumentStatus;
  agtError: string | null;
  issuedAt: Date;
  submittedAt: Date | null;
  validatedAt: Date | null;
}

/**
 * Entidade FiscalDocument (agregado) — documento fiscal electrónico.
 *
 * Invariantes (DP 71/25 + DE 683/25):
 * - imutável após a emissão (correcções por novo documento NC/C);
 * - assinado com JWS (jwsDocumentSignature) e encadeado por hash;
 * - ciclo de vida AGT: PENDING → SUBMITTED → V/I/P.
 */
export class FiscalDocument extends AggregateRoot {
  private constructor(
    private props: FiscalDocumentProps,
    private readonly _id: string,
  ) {
    super();
  }

  static issue(input: {
    id: string;
    seriesId: string;
    documentType: string;
    documentNo: DocumentNo;
    saleId?: string | null;
    companyId: string;
    establishmentNumber: string;
    customerTaxID: string;
    customerCountry: string;
    customerName: string;
    documentDate: Date;
    lines: FiscalDocumentLineProps[];
    netTotal: number;
    taxPayable: number;
    grossTotal: number;
    reason?: string | null;
    referenceDocumentNo?: string | null;
    previousHash: string | null;
    hash: string;
    jwsDocumentSignature: string;
    issuanceMode: IssuanceMode;
  }): FiscalDocument {
    const document = new FiscalDocument(
      {
        seriesId: input.seriesId,
        documentType: input.documentType,
        documentNo: input.documentNo,
        documentStatus: DocumentStatus.NORMAL,
        rejectedDocumentNo: null,
        saleId: input.saleId ?? null,
        companyId: input.companyId,
        establishmentNumber: input.establishmentNumber,
        customerTaxID: input.customerTaxID,
        customerCountry: input.customerCountry,
        customerName: input.customerName,
        documentDate: input.documentDate,
        lines: input.lines,
        netTotal: input.netTotal,
        taxPayable: input.taxPayable,
        grossTotal: input.grossTotal,
        reason: input.reason ?? null,
        referenceDocumentNo: input.referenceDocumentNo ?? null,
        previousHash: input.previousHash,
        hash: input.hash,
        jwsDocumentSignature: input.jwsDocumentSignature,
        issuanceMode: input.issuanceMode,
        submissionUuid: null,
        requestId: null,
        agtStatus: AgtDocumentStatus.PENDING,
        agtError: null,
        issuedAt: input.documentDate,
        submittedAt: null,
        validatedAt: null,
      },
      input.id,
    );

    document.raise(
      new FiscalDocumentIssued(input.id, {
        documentNo: input.documentNo.value,
        documentType: input.documentType,
        grossTotal: input.grossTotal,
        saleId: input.saleId ?? null,
      }),
    );
    if (input.issuanceMode === IssuanceMode.CONTINGENCY) {
      document.raise(
        new FiscalDocumentIssuedInContingency(input.id, {
          documentNo: input.documentNo.value,
          reason: 'Falha de comunicação com a AGT',
        }),
      );
    }
    return document;
  }

  static rehydrate(props: FiscalDocumentProps, id: string): FiscalDocument {
    return new FiscalDocument(props, id);
  }

  /** Regista a submissão ao SIGT (registarFactura). */
  markSubmitted(submissionUuid: string, requestId: string): void {
    this.props.submissionUuid = submissionUuid;
    this.props.requestId = requestId;
    this.props.agtStatus = AgtDocumentStatus.SUBMITTED;
    this.props.submittedAt = new Date();
    this.raise(
      new FiscalDocumentSubmitted(this._id, {
        documentNo: this.props.documentNo.value,
        requestId,
      }),
    );
  }

  /** Regista o resultado da validação posterior (obterEstado). */
  markValidationResult(status: 'V' | 'I' | 'P', error?: string): void {
    if (status === 'I') {
      this.props.agtStatus = AgtDocumentStatus.INVALID;
      this.props.agtError = error ?? 'Documento inválido';
      this.props.validatedAt = new Date();
      this.raise(
        new FiscalDocumentRejected(this._id, {
          documentNo: this.props.documentNo.value,
          error: this.props.agtError,
        }),
      );
      return;
    }
    this.props.agtStatus =
      status === 'V'
        ? AgtDocumentStatus.VALID
        : AgtDocumentStatus.VALID_WITH_PENALTY;
    this.props.agtError = null;
    this.props.validatedAt = new Date();
    this.raise(
      new FiscalDocumentValidated(this._id, {
        documentNo: this.props.documentNo.value,
        status,
      }),
    );
  }

  /** Marca falha de submissão (volta à fila; contingência se aplicável). */
  markSubmissionFailed(error: string): void {
    this.props.agtError = error;
    if (this.props.issuanceMode === IssuanceMode.NORMAL) {
      this.props.issuanceMode = IssuanceMode.CONTINGENCY;
    }
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<FiscalDocumentProps> {
    return this.props;
  }
}
