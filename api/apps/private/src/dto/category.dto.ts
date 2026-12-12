import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryApiDocDto {
  @ApiProperty({ default: 'category name', required: false })
  name!: string;

  @ApiProperty({ type: 'string', format: 'binary', description: 'Choice a file!', required: false })
  icon: any;
}
