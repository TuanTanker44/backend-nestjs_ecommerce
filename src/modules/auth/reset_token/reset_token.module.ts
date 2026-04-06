import { Module } from '@nestjs/common';
import { ResetTokenService } from './reset_token.service';
import { ResetTokenController } from './reset_token.controller';
import { ResetTokenRepository } from './repository/reset_token.repository';
import { MongooseModule } from '@nestjs/mongoose';
import {
  ResetTokenDocument,
  ResetTokenSchema,
} from '../../../schemas/resettoken.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: ResetTokenDocument.name,
        schema: ResetTokenSchema,
        collection: 'reset_tokens',
      },
    ]),
  ],
  providers: [ResetTokenService, ResetTokenRepository],
  controllers: [ResetTokenController],
  exports: [ResetTokenService],
})
export class ResetTokenModule {}
