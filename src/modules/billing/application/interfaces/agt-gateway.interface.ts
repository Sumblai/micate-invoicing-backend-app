export const AGT_GATEWAY = 'AGT_GATEWAY';

export interface AgtRegistrationResult {
  readonly requestID: string;
}

export interface AgtStatusResult {
  /** V — válida, I — inválida, P — válida com penalização. */
  readonly status: 'V' | 'I' | 'P' | 'PROCESSING';
  readonly error?: string;
}

export interface AgtSeriesRequest {
  readonly taxRegistrationNumber: string;
  readonly establishmentNumber: string;
  readonly seriesYear: number;
  readonly documentType: string;
  readonly contingency: boolean;
}

export interface AgtSeriesResult {
  readonly seriesCode: string;
}

/**
 * Porta do gateway AGT (SIGT — Facturação Electrónica).
 * Implementada na infraestrutura (REST/JSON + JWS, DE 683/25 Anexo III).
 */
export interface AgtGateway {
  /** registarFactura — submete documentos (lote ≤ 30). */
  registerDocuments(payload: unknown): Promise<AgtRegistrationResult>;
  /** obterEstado — estado de validação de uma submissão. */
  getStatus(requestId: string, submissionUuid: string): Promise<AgtStatusResult>;
  /** solicitarSerie — criação de série atribuída pela AGT. */
  requestSeries(request: AgtSeriesRequest): Promise<AgtSeriesResult>;
  /** Última comunicação bem-sucedida com a AGT (bloqueio aos 60 dias). */
  lastSuccessfulContact(): Date | null;
}
