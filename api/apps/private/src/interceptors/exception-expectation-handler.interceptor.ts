import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import messages from '@share/constants/messages';
import { createMessages } from '@share/utils';
import RateLimitingException from '@share/exceptions/rate-limiting.exception';
import { EXPECT_EXCEPTION } from '@private/src/enums';

@Injectable()
export default class ExceptionExpectationHandlerInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    const http = context.switchToHttp();
    const request = http.getRequest();
    const exception = request.query['exception'];
    switch (exception) {
      case EXPECT_EXCEPTION.UNAUTHORIZED: {
        throw new UnauthorizedException(messages.USER.UNAUTHORIZED);
      }
      case EXPECT_EXCEPTION.INTERNAL: {
        throw new InternalServerErrorException(messages.COMMON.SERVER_ERROR);
      }
      case EXPECT_EXCEPTION.TIMEOUT: {
        throw new RequestTimeoutException(messages.COMMON.REQUEST_TIMEOUT);
      }
      case EXPECT_EXCEPTION.NOT_PERMISSION: {
        throw new ForbiddenException(messages.USER.NOT_PERMISSION);
      }
      case EXPECT_EXCEPTION.MISS_IDEMPOTENCY_KEY: {
        throw new BadRequestException(messages.COMMON.MISS_IDEMPOTENCY_KEY);
      }
      case EXPECT_EXCEPTION.INVALID_IDEMPOTENCY_KEY: {
        throw new BadRequestException(messages.COMMON.INVALID_IDEMPOTENCY_KEY);
      }
      case EXPECT_EXCEPTION.MISS_TENANT_NAME: {
        throw new BadRequestException(messages.COMMON.MISS_TENANT);
      }
      case EXPECT_EXCEPTION.INVALID_TENANT_NAME: {
        throw new BadRequestException(messages.COMMON.INVALID_TENANT);
      }
      case EXPECT_EXCEPTION.TOO_MANY_REQUEST: {
        throw new RateLimitingException(createMessages(messages.COMMON.THROTTLER_ERROR));
      }
      case EXPECT_EXCEPTION.PROCESS_HANDLING: {
        return of(createMessages(messages.COMMON.REQUEST_HANDLING));
      }
      default:
        return next.handle();
    }
  }
}
