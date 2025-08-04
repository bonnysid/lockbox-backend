import { IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateCredentialDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsOptional()
  @IsUrl()
  url?: string;

  @IsString()
  password: string;

  @IsString()
  login: string;

  @IsOptional()
  @IsString()
  comment?: string;
}
