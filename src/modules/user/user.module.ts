import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserDocument, UserSchema } from '../../schemas/user.schema';
import { UserRepository } from './repository/user.repository';
import { ResetTokenModule } from '../auth/reset_token/reset_token.module';

@Module({
  imports: [
    ResetTokenModule,
    MongooseModule.forFeature([
      { name: UserDocument.name, schema: UserSchema, collection: 'users' },
    ]),
  ],
  controllers: [UserController],
  providers: [UserService, UserRepository],
  exports: [UserService],
})
export class UserModule {}
