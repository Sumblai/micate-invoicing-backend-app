import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validação de pedidos com class-validator (DTOs) — whitelist remove
  // campos não declarados (protecção contra mass assignment).
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );

  // CORS: restringir `origin` aos domínios do frontend em produção.
  app.enableCors({
    origin: process.env['CORS_ORIGIN']?.split(',') ?? true,
    credentials: true,
  });

  // Encerramento gracioso (fecha BD e workers a pedido do orquestrador).
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3006);
}
void bootstrap();
