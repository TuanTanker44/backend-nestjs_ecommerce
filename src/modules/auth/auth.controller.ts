import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';
import { RegisterLocalDto } from './dto/register_local.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @HttpCode(200)
  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const authentication = await this.authService.login(dto);
    res.cookie('access_token', authentication.accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000, // 15 minutes
    });
    return { accessToken: authentication.accessToken };
  }
  @HttpCode(201)
  @Post('register')
  register(@Body() dto: RegisterLocalDto) {
    return this.authService.register(dto);
  }
}
