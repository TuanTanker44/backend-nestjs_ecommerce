import { Controller, Post } from '@nestjs/common';
import { RefreshTokenService } from './refresh_token.service';

@Controller('refresh')
export class RefreshTokenController {
  constructor(private refreshTokenService: RefreshTokenService) {
    Post('/refresh');
  }
}
