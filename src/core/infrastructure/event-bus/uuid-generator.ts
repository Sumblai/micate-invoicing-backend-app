import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { IdGeneratorPort } from '../../application/ports/id-generator.port.js';

/** Gerador de UUID v4. */
@Injectable()
export class UuidGenerator implements IdGeneratorPort {
  generate(): string {
    return randomUUID();
  }
}
