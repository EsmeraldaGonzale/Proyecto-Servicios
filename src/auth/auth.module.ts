import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './auth.user.entity';
import { JwtAuthModule } from './auth.jwt.module';
import { PassportModule } from '@nestjs/passport';


@Module({
  imports: [TypeOrmModule.forFeature([User]),
  PassportModule.register({defaultStrategy: 'jwt'}),
    JwtAuthModule,
  ],
  controllers: [AuthController],
  providers: [AuthService], 
  exports: [AuthService, PassportModule],
})
export class AuthModule {}
