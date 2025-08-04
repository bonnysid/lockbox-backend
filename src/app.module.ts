import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from 'src/database/DatabaseModule';
import { AuthModule, UserModule, CredentialModule } from './modules';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DatabaseModule, UserModule, CredentialModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
