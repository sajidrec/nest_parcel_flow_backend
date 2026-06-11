import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const host = process.env.HOST || '0.0.0.0';
  const port = process.env.PORT || 3000;

  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  app.use((req, res, next) => {
    const delayTimeInMs = 2000;
    setTimeout(next, delayTimeInMs);
  });

  await app.listen(port, host);
}
bootstrap();
