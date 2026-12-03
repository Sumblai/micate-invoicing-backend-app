/**
 * Caso de uso — unidade de orquestração da camada de aplicação.
 * Recebe um pedido de entrada, coordena entidades de domínio e portas,
 * e devolve um resultado. Sem lógica de transporte (HTTP, CLI, etc.).
 */
export interface UseCase<TInput = void, TOutput = void> {
  execute(input: TInput): Promise<TOutput>;
}
