import { Controller, Get, Post, Body, Patch, Delete, UseGuards } from '@nestjs/common';
import { CredentialService } from 'src/modules/credential/credential.service';
import { CreateCredentialDto } from 'src/modules/credential/dto/create-credential.dto';
import { UpdateCredentialDto } from 'src/modules/credential/dto/update-credential.dto';
import { UserJWT } from 'src/express';
import { CurrentUser, ParamUUID, AuthGuard } from 'src/common';

@UseGuards(AuthGuard)
@Controller('credentials')
export class CredentialController {
  constructor(private readonly credentialService: CredentialService) {}

  @Post()
  create(@Body() createCredentialDto: CreateCredentialDto, @CurrentUser() user: UserJWT) {
    return this.credentialService.create(user, createCredentialDto);
  }

  @Get()
  findAll(@CurrentUser() user: UserJWT) {
    return this.credentialService.findAll(user);
  }

  @Get(':id')
  findOne(@ParamUUID('id') id: string, @CurrentUser() user: UserJWT) {
    return this.credentialService.findOne(user, id);
  }

  @Patch(':id')
  update(@ParamUUID('id') id: string, @Body() updateCredentialDto: UpdateCredentialDto, @CurrentUser() user: UserJWT) {
    return this.credentialService.update(user, id, updateCredentialDto);
  }

  @Delete(':id')
  remove(@ParamUUID('id') id: string, @CurrentUser() user: UserJWT) {
    return this.credentialService.remove(user, id);
  }
}
