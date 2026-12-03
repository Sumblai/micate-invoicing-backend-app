import { Injectable } from '@nestjs/common';
import type { ClockPort } from '../../application/ports/clock.port.js';

/** Relógio do sistema. */
@Injectable()
export class SystemClock implements ClockPort {
  now(): Date {
    return new Date();
  }
}
