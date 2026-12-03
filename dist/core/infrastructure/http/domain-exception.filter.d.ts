import { type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { DomainException } from '../../domain/exceptions/domain-exception.js';
export declare class DomainExceptionFilter implements ExceptionFilter {
    catch(exception: DomainException, host: ArgumentsHost): void;
}
