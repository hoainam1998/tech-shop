import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiQuery,
  ApiRequestTimeoutResponse,
  ApiTooManyRequestsResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { EXPECT_EXCEPTION } from '@private/src/enums';
import { MessageResponse } from '@private/src/dto/common.dto';

export const apiBadRequestResponse = ApiBadRequestResponse({
  description: 'Bad Request',
  type: MessageResponse,
});

export const apiQuery = ApiQuery({
  description: 'This is mock query parameter. It will be remove on production.',
  name: 'exception',
  enum: EXPECT_EXCEPTION,
  required: false,
});

export const apiUnauthorizedResponse = ApiUnauthorizedResponse({
  description: 'Unauthorized credential!',
  type: MessageResponse,
});

export const apiInternalServerResponse = ApiInternalServerErrorResponse({
  description: 'Internal server!',
  type: MessageResponse,
});

export const apiForbiddenResponse = ApiForbiddenResponse({
  description: 'Do not permission!',
  type: MessageResponse,
});

export const apiTooManyRequestsResponse = ApiTooManyRequestsResponse({
  description: 'Too many request!',
  type: MessageResponse,
});

export const apiRequestTimeoutResponse = ApiRequestTimeoutResponse({
  description: 'Request timeout!',
  type: MessageResponse,
});

export const apiMissingIdempotencyResponse = ApiBadRequestResponse({
  description: 'Missing idempotency key in header!',
  type: MessageResponse,
});

export const apiInvalidIdempotencyResponse = ApiBadRequestResponse({
  description: 'Your idempotency key is invalid!',
  type: MessageResponse,
});

export const apiMissingTenantNameResponse = ApiBadRequestResponse({
  description: 'Missing tenant name in header!',
  type: MessageResponse,
});

export const apiInvalidTenantNameResponse = ApiBadRequestResponse({
  description: 'Your tenant name is invalid!',
  type: MessageResponse,
});

export const apiProcessHandlingResponse = ApiBadRequestResponse({
  description: 'Your process are handling!',
  type: MessageResponse,
});
