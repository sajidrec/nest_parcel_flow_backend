import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const host = process.env.HOST || '0.0.0.0';
  const port = process.env.PORT || 3000;

  app.use((req, res, next) => {
    const delayTimeInMs = 2000;
    setTimeout(next, delayTimeInMs);
  });

  await app.listen(port, host);
}
bootstrap();
