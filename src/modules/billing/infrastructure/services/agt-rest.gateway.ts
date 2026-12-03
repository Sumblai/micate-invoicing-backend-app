import { Inject, Injectable, Logger } from '@nestjs/common';
import type {
  AgtGateway,
  AgtRegistrationResult,
  AgtSeriesRequest,
  AgtSeriesResult,
  AgtStatusResult,
} from '../../application/interfaces/agt-gateway.interface.js';
import {
  DOCUMENT_SIGNER,
  type DocumentSigner,
} from '../../application/interfaces/generator-ports.interface.js';
import { SigningKeysService } from './signing-keys.service.js';

/**
 * Gateway REST/JSON para o SIGT da AGT (Anexo III do DE 683/25).
 *
 * - Base URL: HML `sifphml.minfin.gov.ao/sigt/fe/v1`, PROD
 *   `sifp.minfin.gov.ao/sigt/fe/v1` (override: AGT_BASE_URL);
 * - Autenticação: HTTP Basic (credenciais atribuídas no Portal do Parceiro);
 * - Registo da última comunicação bem-sucedida (bloqueio aos 60 dias,
 *   art. 17.º n.º 5 do DP 71/25).
 */
@Injectable()
export class AgtRestGateway implements AgtGateway {
  private readonly logger = new Logger(AgtRestGateway.name);
  private readonly baseUrl: string;
  private readonly username: string;
  private readonly password: string;
  private lastSuccess: Date | null = null;

  constructor(
    private readonly keys: SigningKeysService,
    @Inject(DOCUMENT_SIGNER) private readonly signer: DocumentSigner,
  ) {
    this.baseUrl =
      process.env['AGT_BASE_URL'] ??
      'https://sifphml.minfin.gov.ao/sigt/fe/v1';
    this.username = process.env['AGT_USERNAME'] ?? '';
    this.password = process.env['AGT_PASSWORD'] ?? '';
  }

  lastSuccessfulContact(): Date | null {
    return this.lastSuccess;
  }

  async registerDocuments(
    payload: Record<string, unknown>,
  ): Promise<AgtRegistrationResult> {
    const softwareInfoDetail = {
      productId: this.keys.productId,
      productVersion: this.keys.productVersion,
      softwareValidationNumber: this.keys.softwareValidationNumber,
    };
    const body = {
      ...payload,
      softwareInfo: {
        softwareInfoDetail,
        jwsSoftwareSignature: await this.signer.signSoftware(softwareInfoDetail),
      },
    };
    const response = await this.call('registarFactura', body);
    return { requestID: asString(response['requestID']) };
  }

  async getStatus(
    requestId: string,
    submissionUuid: string,
  ): Promise<AgtStatusResult> {
    const response = await this.call('obterEstado', {
      requestID: requestId,
      submissionUUID: submissionUuid,
    });
    const status = asString(response['status']);
    if (status === 'V' || status === 'I' || status === 'P') {
      return { status, error: asString(response['error']) || undefined };
    }
    return { status: 'PROCESSING' };
  }

  async requestSeries(request: AgtSeriesRequest): Promise<AgtSeriesResult> {
    const signature = await this.signer.signRequest({
      taxRegistrationNumber: request.taxRegistrationNumber,
      establishmentNumber: request.establishmentNumber,
      seriesYear: String(request.seriesYear),
      documentType: request.documentType,
    });
    const softwareInfoDetail = {
      productId: this.keys.productId,
      productVersion: this.keys.productVersion,
      softwareValidationNumber: this.keys.softwareValidationNumber,
    };
    const response = await this.call('solicitarSerie', {
      taxRegistrationNumber: request.taxRegistrationNumber,
      establishmentNumber: request.establishmentNumber,
      seriesYear: String(request.seriesYear),
      documentType: request.documentType,
      seriesContingencyIndicator: request.contingency ? 'S' : 'N',
      jwsSignature: signature,
      softwareInfo: {
        softwareInfoDetail,
        jwsSoftwareSignature: await this.signer.signSoftware(softwareInfoDetail),
      },
    });
    return { seriesCode: asString(response['seriesFEResult']) };
  }

  private async call(
    service: string,
    body: unknown,
  ): Promise<Record<string, unknown>> {
    if (!this.username) {
      throw new Error(
        'Credenciais AGT não configuradas (AGT_USERNAME/AGT_PASSWORD)',
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch(`${this.baseUrl}/${service}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Basic ${Buffer.from(
            `${this.username}:${this.password}`,
          ).toString('base64')}`,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const json = (await response.json()) as Record<string, unknown>;
      if (!response.ok) {
        throw new Error(
          `AGT ${service} respondeu ${response.status}: ${JSON.stringify(json)}`,
        );
      }
      this.lastSuccess = new Date();
      return json;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Falha na comunicação AGT (${service}): ${message}`);
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}
