import { HTTP_METHOD, NODE_ENV } from '@monorepo/enums';

export { HTTP_METHOD, NODE_ENV };

export const TENANT_NAME = { ADMIN: 'admin', CUSTOMER: 'customer', EMPLOYEE: 'employee' } as const;
