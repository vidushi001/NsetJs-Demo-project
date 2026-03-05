import { Module,MiddlewareConsumer,NestModule,RequestMethod  } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RegistartionModule } from './registartion/registartion.module';
import { LoggerMiddleware } from './common/loggerMiddleware';

import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017/nest'),
    RegistartionModule,
    UserModule,
    AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .exclude({path:'allUsers',method: RequestMethod.GET})
      .forRoutes('user');
  }
}
