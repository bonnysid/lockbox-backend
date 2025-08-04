import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateCredentialDto } from 'src/modules/credential/dto/create-credential.dto';
import { UpdateCredentialDto } from 'src/modules/credential/dto/update-credential.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Credential } from './entities';
import { Equal, Repository } from 'typeorm';
import { UserJWT } from 'src/express';

@Injectable()
export class CredentialService {
  constructor(@InjectRepository(Credential) private readonly credentialRepository: Repository<Credential>) {}

  create(user: UserJWT, createCredentialDto: CreateCredentialDto) {
    const credential = this.credentialRepository.create({ ...createCredentialDto, user: { id: user.userId } });

    return this.credentialRepository.save(credential);
  }

  findAll(user: UserJWT) {
    return this.credentialRepository.find({
      where: {
        user: Equal(user.userId),
      },
    });
  }

  async findOne(user: UserJWT, id: string) {
    const candidate = await this.credentialRepository.findOne({
      where: {
        user: Equal(user.userId),
        id,
      },
    });

    if (!candidate) {
      throw new BadRequestException('Credential not found');
    }

    return candidate;
  }

  async update(user: UserJWT, id: string, updateCredentialDto: UpdateCredentialDto) {
    const credential = await this.findOne(user, id);

    Object.assign(credential, updateCredentialDto);

    return this.credentialRepository.save(credential);
  }

  async remove(user: UserJWT, id: string) {
    const candidate = await this.findOne(user, id);

    return this.credentialRepository.remove(candidate);
  }
}
