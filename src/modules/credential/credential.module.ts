import { Module } from '@nestjs/common';
import { CredentialService } from 'src/modules/credential/credential.service';
import { CredentialController } from 'src/modules/credential/credential.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Credential } from './entities';

@Module({
  imports: [TypeOrmModule.forFeature([Credential])],
  controllers: [CredentialController],
  providers: [CredentialService],
})
export class CredentialModule {}
