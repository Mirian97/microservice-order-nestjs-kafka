import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices/enums';
import { AppModule } from './app.module';

const SERVICE_NAME = process.env.SERVICE_NAME;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.useLogger(
    new Logger(process.env.SERVICE_NAME || 'Notifications Microservice'),
  );
  app.connectMicroservice({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: [process.env.KAFKA_BROKER || 'localhost:9902'],
      },
      consumer: {
        groupId: `${SERVICE_NAME}-consumer`,
      },
    },
  });

  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
  console.log(`🚀 ${SERVICE_NAME} running on port ${process.env.PORT}`);
}
bootstrap();
