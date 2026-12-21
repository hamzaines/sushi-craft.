import { IsArray, IsInt, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CustomizeSushiDto {
  @ApiPropertyOptional({ type: [Number], example: [6] })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  addIngredientIds?: number[];

  @ApiPropertyOptional({ type: [Number], example: [3] })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  removeIngredientIds?: number[];
}