import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomSushiService } from './custom-sushi.service';
import { CustomSushiController } from './custom-sushi.controller';
import { CustomSushi } from './entities/custom-sushi.entity';
import { CatalogStubService } from './catalog.stub.service';

@Module({
  imports: [TypeOrmModule.forFeature([CustomSushi])],
  controllers: [CustomSushiController],
  providers: [CustomSushiService, CatalogStubService],
  exports: [CustomSushiService],
})
export class CustomSushiModule {}