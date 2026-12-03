/**
 * Contexto transaccional opaco — implementação concreta fornecida pela
 * infraestrutura (ex.: cliente de transacção do Prisma). As portas da
 * camada de aplicação e os repositórios do domínio recebem-no para
 * executar trabalho na mesma transacção, sem conhecer a tecnologia.
 */
export interface TransactionContext {
  readonly handle: unknown;
}
