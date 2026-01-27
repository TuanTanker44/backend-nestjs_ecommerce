import {
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Delete,
  Body,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { Types } from 'mongoose';
import { RegisterLocalDto } from '../auth/dto/register_local.dto';
import { UpdateUserDto } from './dto/update.dto';
import { GetUserResponseDto } from './dto/get-user.respond.dto';
import { UserDocument } from 'src/schemas/user.schema';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get(':id')
  getUserById(@Param('id') id: Types.ObjectId): Promise<GetUserResponseDto> {
    return this.userService.getUserById(id.toString());
  }
  @Post()
  createUser(@Body() dto: RegisterLocalDto): Promise<UserDocument> {
    return this.userService.register(dto);
  }
  @Patch(':id')
  updateUser(
    @Param('id') id: Types.ObjectId,
    @Body() updateDto: UpdateUserDto,
  ): Promise<string> {
    return this.userService.updateUser(id.toString(), updateDto);
  }
  @Delete(':id')
  deleteUser(@Param('id') id: Types.ObjectId): Promise<string> {
    return this.userService.deleteUser(id.toString());
  }
}
