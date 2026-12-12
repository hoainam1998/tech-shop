import { IsBase64, IsString, IsArray, ValidateNested, IsOptional, IsDefined, Matches } from 'class-validator';
import { Type } from 'class-transformer';
import { category } from 'generated/prisma/tech-shop';
import constants from '@share/constants';
import Validate from './validator';

export class Category extends Validate {
  @IsDefined()
  @IsString()
  @Matches(constants.NAME_REGEX_PATTERN)
  name!: string;

  @IsOptional()
  @IsBase64()
  icon!: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  images!: string[];

  constructor(target: category) {
    super();
    Object.assign(this, target);
  }
}
