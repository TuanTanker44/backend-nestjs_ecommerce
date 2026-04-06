import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  RefreshTokenDocument,
  RefreshTokenSchema,
} from '../../../schemas/refreshtoken.schema';
import { RefreshTokenService } from './refresh_token.service';
import { RefreshTokenRepository } from './repository/refreshtoken.repository';
import { UserService } from 'src/modules/user/user.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: RefreshTokenDocument.name,
        schema: RefreshTokenSchema,
        collection: 'refresh_tokens',
      },
    ]),
  ],
  providers: [RefreshTokenService, RefreshTokenRepository, UserService],
  exports: [RefreshTokenService],
})
export class RefreshTokenModule {}
