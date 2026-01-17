import {
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Delete,
  Body,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDocument } from '../../schemas/user.schema';
import { Types } from 'mongoose';
import { RegisterLocalDto } from '../auth/dto/register_local.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get(':id')
  getUserById(@Param('id') id: Types.ObjectId): Promise<UserDocument | null> {
    return this.userService.getUserById(id.toString());
  }
  @Post()
  createUser(@Body() dto: RegisterLocalDto): Promise<UserDocument> {
    return this.userService.register(dto);
  }
  @Patch(':id')
  updateUser(
    @Param('id') id: Types.ObjectId,
    @Body() updateData: Partial<UserDocument>,
  ): Promise<string> {
    return this.userService.updateUser(id.toString(), updateData);
  }
  @Delete(':id')
  deleteUser(@Param('id') id: Types.ObjectId): Promise<string> {
    return this.userService.deleteUser(id.toString());
  }
}
