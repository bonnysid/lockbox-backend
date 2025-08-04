import { Controller, Get, UseGuards, Body, Res, UnauthorizedException, Patch } from '@nestjs/common';
import { UserService } from 'src/modules/user/user.service';
import { ChangePasswordDto, UserDto } from 'src/modules/user/dto';
import { CurrentUser, AuthGuard } from 'src/common';
import { Response } from 'express';
import { UserJWT } from 'src/express';

@UseGuards(AuthGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  async getMe(@CurrentUser() user?: UserJWT) {
    if (!user) {
      throw new UnauthorizedException();
    }

    const dbUser = await this.userService.findOne(user.username);

    if (!dbUser) {
      throw new UnauthorizedException();
    }

    return new UserDto(dbUser);
  }

  @Patch('/me/password')
  async changePassword(@Body() changePasswordDto: ChangePasswordDto, @Res() res: Response, @CurrentUser() user: UserJWT) {
    if (!user) {
      throw new UnauthorizedException();
    }

    await this.userService.changePassword(user.username, changePasswordDto);

    return res.status(200).json({ message: 'Password changed successfully' });
  }
}
