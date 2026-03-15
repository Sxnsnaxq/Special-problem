import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  HttpStatus,
  InternalServerErrorException,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ExceptionBase } from 'src/libs/exceptions';
import { ApiErrorResponse } from 'src/libs/api/api-error.response';
import { RequestContextService } from '../context/AppRequestContext';

export class ExceptionInterceptor implements NestInterceptor {
  private readonly logger: Logger = new Logger(ExceptionInterceptor.name);

  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<ExceptionBase> {
    return next.handle().pipe(
      catchError((error) => {
        let err = error;
        if (err.status >= 400 && err.status < 500) {
          this.logger.debug(
            `[${RequestContextService.getRequestId()}] ${JSON.stringify(err)}`,
          );

          const isClassValidatorError =
            Array.isArray(err?.response?.message) &&
            typeof err?.response?.error === 'string' &&
            err.status === 400;
          if (isClassValidatorError) {
            err = new BadRequestException(
              new ApiErrorResponse({
                statusCode: err.status,
                message: 'Validation error',
                error: err?.response?.error,
                code: err?.response?.code,
                subErrors: err?.response?.message,
                correlationId: RequestContextService.getRequestId(),
              }),
            );
          }
        } else {
          this.logger.error(
            `[${RequestContextService.getRequestId()}] ${JSON.stringify(err)}`,
          );
          err = new InternalServerErrorException(
            new ApiErrorResponse({
              statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
              message: 'Internal Server Error',
              error: err?.message,
              code: err?.code,
              correlationId: RequestContextService.getRequestId(),
            }),
          );
        }

        if (!err.correlationId) {
          err.correlationId = RequestContextService.getRequestId();
        }

        if (err.response) {
          err.response.correlationId = err.correlationId;
        }

        return throwError(() => err);
      }),
    );
  }
}
