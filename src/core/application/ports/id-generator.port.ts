export const ID_GENERATOR_PORT = 'ID_GENERATOR_PORT';

/** Gerador de identificadores únicos (UUID v4), injectável. */
export interface IdGeneratorPort {
  generate(): string;
}
