import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor
} from "@nestjs/common";
import type { Request, Response } from "express";
import { Observable, tap } from "rxjs";

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const startedAt = Date.now();
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      tap(() => {
        const log = {
          timestamp: new Date().toISOString(),
          level: "info",
          action: `${request.method} ${request.path}`,
          duration_ms: Date.now() - startedAt,
          status_code: response.statusCode,
          message: "request completed"
        };
        process.stdout.write(`${JSON.stringify(log)}\n`);
      })
    );
  }
}
