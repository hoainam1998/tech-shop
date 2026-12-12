import { IsString, IsDefined, IsOptional, IsBoolean, Matches } from 'class-validator';
import constants from '@share/constants';

export class CreateCategory {
  @IsDefined()
  @IsString()
  @Matches(constants.NAME_REGEX_PATTERN)
  name!: string;
}

export class CategorySelect {
  @IsOptional()
  @IsBoolean()
  name!: boolean;

  @IsOptional()
  @IsBoolean()
  icon!: boolean;
}
