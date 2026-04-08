import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: "https://student-table-lac.vercel.app", // allow your frontend
  });
  
  const port = 3000;
  await app.listen(port);

  console.log(`🚀 Backend running at: http://localhost:3000/students`);
}
bootstrap();
