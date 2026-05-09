import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  // NestExpressApplication is required for SwaggerModule.serveStatic (useStaticAssets)
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const logger = new Logger('Bootstrap');

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new LoggingInterceptor());
  app.enableCors();

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Trade Marketing Backend')
    .setDescription(
      'Public Hyperliquid wallet analytics — no auth required.\n\n' +
      '**Test wallets:**\n' +
      '- `0x31ca8395cf837de08b24da3f660e77761dfb974b`\n' +
      '- `0x000000000000000000000000000000000000dead`',
    )
    .setVersion('1.0')
    .addTag('Hyperliquid')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  logger.log(`Server running on http://localhost:${port}`);
  logger.log(`Swagger UI at  http://localhost:${port}/api/docs`);
}
bootstrap();
