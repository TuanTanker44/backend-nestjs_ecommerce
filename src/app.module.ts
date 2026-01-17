// Định nghĩa các route cơ bản
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { RefreshtokenModule } from './modules/auth/refreshtoken/refreshtoken.module';
import { RefreshtokenRepositoryService } from './modules/auth/refreshtoken/refreshtoken.repository';
import { ProductService } from './modules/product/product.service';
import { ProductController } from './modules/product/product.controller';
import { ProductModule } from './modules/product/product.module';

@Module({
  imports: [
    UserModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGO_URI || '', {
      dbName: process.env.MONGO_DB_NAME,
    }),
    RefreshtokenModule,
    ProductModule,
  ],
  controllers: [AppController, ProductController],
  providers: [AppService, RefreshtokenRepositoryService, ProductService],
})
export class AppModule {}
