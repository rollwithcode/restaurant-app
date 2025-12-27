import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import configuration from 'src/shared/config/configuration';
import { validate } from 'src/shared/config/env.validation';
import { MongooseModule } from '@nestjs/mongoose';
import { MongooseConfigService } from 'src/shared/config/database/mongoose-configuration';
import { ItemsModule } from 'src/modules/items/items.module';
import { OrdersModule } from 'src/modules/orders/orders.module';
import { GeneralModule } from 'src/modules/general/general.module';
import { PostsModule } from 'src/modules/posts/posts.module';
import { AuthModule } from 'src/modules/auth/auth.module';
import { QrModule } from 'src/modules/qr/qr.module';
import { EventsModule } from 'src/modules/events/events.module';
import { GatewayModule } from 'src/modules/gateway/gateway.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      validate,
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      useClass: MongooseConfigService,
    }),
    // Core modules
    EventsModule,
    AuthModule,
    // Feature modules
    ItemsModule,
    OrdersModule,
    GeneralModule,
    PostsModule,
    QrModule,
    GatewayModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
