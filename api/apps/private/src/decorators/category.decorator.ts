import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiConsumes, ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';
import {
  apiQuery,
  apiBadRequestResponse,
  apiInternalServerResponse,
  apiForbiddenResponse,
  apiInvalidIdempotencyResponse,
  apiMissingIdempotencyResponse,
  apiMissingTenantNameResponse,
  apiInvalidTenantNameResponse,
  apiTooManyRequestsResponse,
  apiProcessHandlingResponse,
  apiRequestTimeoutResponse,
  apiUnauthorizedResponse,
} from '@private/src/decorators/common.decorator';
import { MessageResponse } from '@private/src/dto/common.dto';
import { CreateCategoryApiDocDto } from '@private/src/dto/category.dto';

const apiBody = ApiBody({
  description:
    'All properties in this request are requirement. But you can send an empty value with them to check what happen.',
  type: CreateCategoryApiDocDto,
});

const apiCreatedResponse = ApiCreatedResponse({
  description: 'Create a category successful!',
  type: MessageResponse,
});

const ApiCategoryCreateDoc = applyDecorators(
  apiQuery,
  apiBody,
  apiInternalServerResponse,
  apiForbiddenResponse,
  apiInvalidIdempotencyResponse,
  apiMissingIdempotencyResponse,
  apiMissingTenantNameResponse,
  apiInvalidTenantNameResponse,
  apiTooManyRequestsResponse,
  apiProcessHandlingResponse,
  apiRequestTimeoutResponse,
  apiUnauthorizedResponse,
  apiCreatedResponse,
  apiBadRequestResponse,
  ApiConsumes('multipart/form-data'),
  ApiOperation({ summary: 'Upload a file' }),
);

export { ApiCategoryCreateDoc };
