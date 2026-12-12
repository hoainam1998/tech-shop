import { INestApplication } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const customMarkdownStyle = `
  .renderedMarkdown {
    font-size: 14px;
    font-weight: bold;
  }

  .parameter__name {
    font-weight: bold !important;
  }
`;

export default (tag: string, app: INestApplication<any>): void => {
  if (process.env.NODE_ENV === undefined || process.env.NODE_ENV === 'development') {
    const documentBuilder = new DocumentBuilder()
      .setTitle('Tech shop API example')
      .setDescription('The Tech shop API description')
      .setVersion('1.0')
      .addTag(tag)
      .build();
    const documentFactory = () => SwaggerModule.createDocument(app, documentBuilder);
    SwaggerModule.setup('api', app, documentFactory, { customCss: customMarkdownStyle });
  }
};
