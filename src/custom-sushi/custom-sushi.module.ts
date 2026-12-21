import { Module } from '@nestjs/common';
import { CustomSushiService } from './custom-sushi.service.js';
import { CustomSushiController } from './custom-sushi.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomSushi } from './entities/custom-sushi.entity.js';
TypeOrmModule.forFeature([CustomSushi]);

@Module({
  controllers: [CustomSushiController],
  providers: [CustomSushiService],
})
export class CustomSushiModule {}
