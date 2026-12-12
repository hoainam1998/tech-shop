export enum EXPECT_EXCEPTION {
  INTERNAL = 'Internal Exception',
  TIMEOUT = 'Timeout Exception',
  NOT_PERMISSION = 'Not Permission Exception',
  UNAUTHORIZED = 'Authorization Exception',
  MISS_IDEMPOTENCY_KEY = 'Missing Idempotency key exception',
  INVALID_IDEMPOTENCY_KEY = 'Invalid Idempotency key exception',
  MISS_TENANT_NAME = 'Missing Tenant name exception',
  INVALID_TENANT_NAME = 'Invalid Tenant name exception',
  TOO_MANY_REQUEST = 'Too many request exception',
  PROCESS_HANDLING = 'The process are handling',
}
