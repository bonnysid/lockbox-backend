import { Module } from '@nestjs/common';
import { AuthService } from 'src/modules/auth/auth.service';
import { AuthController } from 'src/modules/auth/auth.controller';
import { User, UserModule, UserService } from 'src/modules/user';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshToken } from 'src/modules/auth/entities';
import { RefreshTokenService } from 'src/modules/auth/refresh-token.service';

@Module({
  imports: [
    UserModule,
    JwtModule.register({
      global: true,
    }),
    TypeOrmModule.forFeature([RefreshToken, User]),
  ],
  providers: [AuthService, RefreshTokenService, UserService],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
