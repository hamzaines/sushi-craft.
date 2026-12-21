import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SushiType } from './sushi-type.entity';
import { SushiTypeIngredient } from './sushi-type-ingredient.entity';
import { IngredientsModule } from '../ingredients/ingredients.module';
import { SushiTypesService } from './sushi-types.service';
import { SushiTypesController } from './sushi-types.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([SushiType, SushiTypeIngredient]),
    IngredientsModule,
  ],
  controllers: [SushiTypesController],
  providers: [SushiTypesService],
  exports: [TypeOrmModule, SushiTypesService],
})
export class SushiTypesModule {}