import { Injectable, Logger } from '@nestjs/common';
import { generateKeyPairSync } from 'node:crypto';

/**
 * Gestão das chaves de assinatura (JWS RS256) — DE 683/25 Anexo I.
 *
 * - chave do PRODUTOR do software (jwsSoftwareSignature);
 * - chave do EMISSOR/contribuinte (jwsDocumentSignature, jwsSignature).
 *
 * Em produção as chaves vêm da AGT (Portal do Parceiro) via variáveis de
 * ambiente (`AGT_PRODUCER_PRIVATE_KEY`, `AGT_ISSUER_PRIVATE_KEY`, PEM).
 * Sem chaves configuradas, gera-se um par efémero de DESENVOLVIMENTO —
 * nunca usar em produção (a AGT rejeita assinaturas não certificadas).
 */
@Injectable()
export class SigningKeysService {
  private readonly logger = new Logger(SigningKeysService.name);

  readonly producerPrivateKeyPem: string;
  readonly issuerPrivateKeyPem: string;
  readonly softwareValidationNumber: string;
  readonly productId: string;
  readonly productVersion: string;
  readonly isDevKey: boolean;

  constructor() {
    const producerKey = process.env['AGT_PRODUCER_PRIVATE_KEY'];
    const issuerKey = process.env['AGT_ISSUER_PRIVATE_KEY'];

    this.softwareValidationNumber =
      process.env['AGT_SOFTWARE_VALIDATION_NUMBER'] ?? 'C_DEV';
    this.productId = process.env['AGT_PRODUCT_ID'] ?? 'Micate Factura';
    this.productVersion = process.env['AGT_PRODUCT_VERSION'] ?? '1.0.0';

    if (producerKey && issuerKey) {
      this.producerPrivateKeyPem = producerKey.replace(/\\n/g, '\n');
      this.issuerPrivateKeyPem = issuerKey.replace(/\\n/g, '\n');
      this.isDevKey = false;
      return;
    }

    this.isDevKey = true;
    this.logger.warn(
      'Chaves AGT não configuradas — a usar chaves RSA de desenvolvimento. ' +
        'Em produção, definir AGT_PRODUCER_PRIVATE_KEY e AGT_ISSUER_PRIVATE_KEY.',
    );
    this.producerPrivateKeyPem = generateKeyPairSync('rsa', {
      modulusLength: 2048,
    }).privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
    this.issuerPrivateKeyPem = generateKeyPairSync('rsa', {
      modulusLength: 2048,
    }).privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
  }
}
