import type { ClockPort } from '../../application/ports/clock.port.js';
export declare class SystemClock implements ClockPort {
    now(): Date;
}
