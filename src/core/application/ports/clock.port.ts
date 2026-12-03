export const CLOCK_PORT = 'CLOCK_PORT';

/** Relógio injectável — permite determinismo em testes e consistência temporal. */
export interface ClockPort {
  now(): Date;
}
