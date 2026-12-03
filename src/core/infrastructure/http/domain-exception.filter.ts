import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { DomainException } from '../../domain/exceptions/domain-exception.js';

/**
 * Filtro global — traduz excepções de domínio em respostas HTTP:
 * - *NOT_FOUND       → 404
 * - *ALREADY_EXISTS  → 409
 * - INVALID_CREDENTIALS / INVALID_TOKEN → 401
 * - restantes (INVALID_*, violações)    → 400
 */
@Catch(DomainException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse();
    const status = statusFor(exception.code);
    response.status(status).json({
      statusCode: status,
      message: exception.message,
      error: exception.code,
    });
  }
}

function statusFor(code: string): number {
  if (code.endsWith('NOT_FOUND')) return HttpStatus.NOT_FOUND;
  if (code.endsWith('ALREADY_EXISTS') || code.endsWith('ALREADY_OPEN')) {
    return HttpStatus.CONFLICT;
  }
  if (code === 'INVALID_CREDENTIALS' || code === 'INVALID_TOKEN') {
    return HttpStatus.UNAUTHORIZED;
  }
  return HttpStatus.BAD_REQUEST;
}
