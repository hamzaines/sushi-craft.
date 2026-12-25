import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CustomSushiModule } from './custom-sushi/custom-sushi.module.js';
import { SushiTypesModule } from './sushi-types/sushi-types.module.js';
import { IngredientsModule } from './ingredients/ingredients.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { OrdersModule } from './orders/orders.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'better-sqlite3',
        database: config.get<string>('DB_DATABASE', 'db.sqlite'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    CustomSushiModule,
    IngredientsModule,
    SushiTypesModule,
    UsersModule,
    AuthModule,

    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}