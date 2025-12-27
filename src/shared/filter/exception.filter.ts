import { Environment } from '../config/env.validation';
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    const isDev = process.env.NODE_ENV === Environment.Development;

    // Extract error details
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: any = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const resObj = exception.getResponse();
      if (typeof resObj === 'string') {
        message = resObj;
      } else if (typeof resObj === 'object' && resObj !== null) {
        const obj = resObj as Record<string, any>;
        message = obj.message || message;
        if (obj.errors) {
          errors = obj.errors;
        } else if (obj.message && Array.isArray(obj.message)) {
          errors = obj.message;
        }
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    // Extract stack/frame
    let stack: string | undefined;
    let errorFunctionContext: string | undefined;
    if (exception instanceof Error) {
      stack = exception.stack;
      // Try to get the function and line number from the stack trace
      if (stack) {
        const stackLines = stack.split('\n');
        if (stackLines.length > 1) {
          // e.g. "    at functionName (filename:line:col)"
          const match = stackLines[1].match(/at (?<fn>.+?) \((?<file>.+?)\)/);
          if (match?.groups) {
            errorFunctionContext = `${match.groups.fn} (${match.groups.file})`;
          }
        }
      }
    }

    // Grab useful request info
    const requestId = req['id'] || req.headers['x-request-id'] || undefined;
    const requestBody = req.body;
    const requestPath = req.originalUrl || req.url;
    const requestMethod = req.method;
    const user = req['user'] || undefined;

    // Build log object
    const logObj: Record<string, any> = {
      requestId,
      method: requestMethod,
      path: requestPath,
      status,
      message,
      errors,
      user,
      body: requestBody,
      error: exception instanceof Error ? exception.message : undefined,
      stack: isDev && stack ? stack : undefined,
      errorFunctionContext:
        isDev && errorFunctionContext ? errorFunctionContext : undefined,
    };

    // Remove undefined values for clarity
    Object.keys(logObj).forEach(
      (key) => logObj[key] === undefined && delete logObj[key],
    );

    // Log error
    if (isDev) this.logger.error(logObj);
    else {
      this.logger.error(
        `[${requestId}] ${message}`,
        exception instanceof Error ? exception.stack : undefined,
        JSON.stringify(logObj),
      );
    }

    // Respond to client
    res.status(status).json({
      status,
      success: status > 200 && status <= 300,
      message,
      errors,
      ...(isDev && stack ? { stack } : {}),
    });
  }
}
