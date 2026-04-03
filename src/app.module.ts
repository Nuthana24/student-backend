import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentModule } from './student/student.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: '1234',
      database: 'student_db',
      autoLoadEntities: true,
      synchronize: true, // auto create tables
    }),
    StudentModule,
  ],
})
export class AppModule {}