import { IsString, IsStrongPassword, MaxLength, MinLength } from 'class-validator';

export class SingUpDto {
  @IsString()
  @MaxLength(255)
  @MinLength(4)
  username: string;

  @IsStrongPassword()
  @MaxLength(255)
  @MinLength(8)
  password: string;
}
