import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthService } from './auth/auth.service';
import { UserDocument } from './user.model';
import { Types } from 'mongoose';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
  ) {}
  @Get(':id')
  getUserById(@Param('id') id: Types.ObjectId): Promise<UserDocument> {
    return this.userService.getUserById(id);
  }
}
