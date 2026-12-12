import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { GlobalValidatePipe } from '@share/pipes';
import ENVService from '@share/environment-config/env-config.service';
import HttpExceptionFilter from '@share/exception-filter/http-exception.filter';
import { buildSwagger } from '@share/utils';
import { PrivateModule } from '@private/src/private.module';
import ExceptionExpectationHandlerInterceptor from '@private/src/interceptors/exception-expectation-handler.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(PrivateModule);
  const config: ENVService = app.get(ENVService);
  const port = config.Port.API_PORT || 5000;

  buildSwagger('private', app);
  app.setGlobalPrefix('private');
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalPipes(GlobalValidatePipe.getInstance());
  app.useGlobalInterceptors(new ExceptionExpectationHandlerInterceptor());
  await app.listen(port, () => Logger.log(`App started at ${port}`, 'App Bootstrap'));
}
void bootstrap();
