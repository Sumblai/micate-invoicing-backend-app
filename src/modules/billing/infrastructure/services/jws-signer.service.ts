import { Injectable } from '@nestjs/common';
import { createSign } from 'node:crypto';
import type { DocumentSigner } from '../../application/interfaces/generator-ports.interface.js';
import { SigningKeysService } from './signing-keys.service.js';

function b64url(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url');
}

/**
 * Implementação do DocumentSigner — JWS compacto RS256 (RSA + SHA-256),
 * resultado em Base64URL (Anexo I do DE 683/25).
 */
@Injectable()
export class JwsSignerService implements DocumentSigner {
  constructor(private readonly keys: SigningKeysService) {}

  /** jwsDocumentSignature — chave privada do EMISSOR. */
  signDocument(payload: Record<string, unknown>): Promise<string> {
    return Promise.resolve(this.sign(payload, this.keys.issuerPrivateKeyPem));
  }

  /** jwsSoftwareSignature — chave privada do PRODUTOR do software. */
  signSoftware(payload: Record<string, unknown>): Promise<string> {
    return Promise.resolve(this.sign(payload, this.keys.producerPrivateKeyPem));
  }

  /** jwsSignature — chave privada do EMISSOR sobre o pedido de serviço. */
  signRequest(payload: Record<string, unknown>): Promise<string> {
    return Promise.resolve(this.sign(payload, this.keys.issuerPrivateKeyPem));
  }

  private sign(payload: object, privateKeyPem: string): string {
    const header = { typ: 'JWS', alg: 'RS256' };
    const signingInput = `${b64url(JSON.stringify(header))}.${b64url(
      JSON.stringify(payload),
    )}`;
    const signer = createSign('RSA-SHA256');
    signer.update(signingInput);
    return `${signingInput}.${signer.sign(privateKeyPem).toString('base64url')}`;
  }
}
