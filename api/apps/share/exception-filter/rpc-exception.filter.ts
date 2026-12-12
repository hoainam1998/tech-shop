import { Catch, HttpException, InternalServerErrorException } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';
import { createMessage } from '@share/utils';
import messages from '@share/constants/messages';

@Catch()
export default class RpcExceptionsFilter extends BaseRpcExceptionFilter {
  catch(exception: any): Observable<any> {
    let errorPayload: string | object;

    // Case 1: When exception already is RpcException.
    if (exception instanceof RpcException) {
      errorPayload = exception.getError();
    }
    // Case 2: Exception is a HttpException.
    else if (exception instanceof HttpException) {
      errorPayload = exception;
    }
    // Case 3: Exception is normal error.
    else {
      errorPayload = new InternalServerErrorException(createMessage(messages.COMMON.SERVER_ERROR));
    }

    const rpcError = new RpcException(errorPayload);

    return throwError(() => rpcError.getError());
  }
}
