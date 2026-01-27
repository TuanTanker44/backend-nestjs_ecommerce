import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  RefreshTokenDocument,
  RefreshTokenSchema,
} from '../../../schemas/refreshtoken.schema';
import { RefreshTokenService } from './refreshtoken.service';
import { RefreshTokenRepository } from './repository/refreshtoken.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RefreshTokenDocument.name, schema: RefreshTokenSchema },
    ]),
  ],
  providers: [RefreshTokenService, RefreshTokenRepository],
  exports: [RefreshTokenService],
})
export class RefreshTokenModule {}
