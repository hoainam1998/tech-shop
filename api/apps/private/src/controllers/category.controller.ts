import { Body, Controller, HttpCode, HttpStatus, Post, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Observable, of } from 'rxjs';
import { ApiTags } from '@nestjs/swagger';
import { UploadSvgImage } from '@share/decorators';
import { CreateCategory } from '@share/dto/validators/category';
import { MessageResponseType } from '@share/interfaces';
import CategoryRouter from '@share/router/category';
import { createMessages } from '@share/utils';
import messages from '@share/constants/messages';
import { ApiCategoryCreateDoc } from '@private/src/decorators/category.decorator';

@ApiTags(CategoryRouter.BaseUrl)
@Controller(CategoryRouter.BaseUrl)
export default class CategoryController {
  @HttpCode(HttpStatus.CREATED)
  @Post(CategoryRouter.CreateCategory.Relative)
  @UseInterceptors(FileInterceptor('icon'))
  @ApiCategoryCreateDoc
  createCategory(
    @Body() category: CreateCategory,
    @UploadSvgImage('icon') icon: string,
  ): Observable<MessageResponseType> {
    Object.assign(category, { icon });
    return of(createMessages(messages.CATEGORY.ADD_CATEGORY_SUCCESS));
  }
}
