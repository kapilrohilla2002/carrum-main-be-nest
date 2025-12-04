import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const port = parseInt(process.env.PORT || '8080', 10);

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port,
        timeout: 100000,
      }
    },
  );

  const configService = app.get(ConfigService);
  const configuredPort = configService.get<number>('app.port') || port;

  console.log(`Microservice is listening on port ${configuredPort}`);
  await app.listen();
}
bootstrap();
