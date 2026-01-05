import { Injectable, NotFoundException } from '@nestjs/common';
import { UserDocument } from './user.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(UserDocument.name)
    private readonly UserModel: Model<UserDocument>,
  ) {}
  async getUserById(id: Types.ObjectId): Promise<UserDocument> {
    const user = await this.UserModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException('User not found in the database');
    }

    return user;
  }
}
