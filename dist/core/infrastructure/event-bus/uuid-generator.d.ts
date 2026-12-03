import type { IdGeneratorPort } from '../../application/ports/id-generator.port.js';
export declare class UuidGenerator implements IdGeneratorPort {
    generate(): string;
}
