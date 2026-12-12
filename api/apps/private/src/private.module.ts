import { Module } from '@nestjs/common';
import ENVService from '@share/environment-config/env-config.service';
import EnvironmentConfigModule from '@share/environment-config/environment-config.module';
import CategoryController from '@private/src/controllers/category.controller';

@Module({
  imports: [EnvironmentConfigModule],
  controllers: [CategoryController],
  providers: [ENVService],
})
export class PrivateModule {}
