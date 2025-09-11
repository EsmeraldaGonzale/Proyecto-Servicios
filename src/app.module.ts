// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/auth.user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // O la dirección de tu servidor de PostgreSQL
      port: 5432,
      username: 'postgres', // Tu usuario de la base de datos
      password: 'E1007704158', // Tu contraseña de la base de datos
      database: 'SERVICIO', // El nombre de tu base de datos
      entities: [User],
      synchronize: true, // ¡Solo para desarrollo! No usar en producción
    }),
    AuthModule,
  ],
})
export class AppModule {}