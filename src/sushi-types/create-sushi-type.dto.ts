import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SushiIngredientDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  ingredientId: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  isMandatory: boolean;
}

export class CreateSushiTypeDto {
  @ApiProperty({ example: 'Sushi Hello Kitty' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Hello Kitty' })
  @IsString()
  @IsNotEmpty()
  character: string;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @IsInt()
  @Min(0)
  maxIngredients?: number;

  @ApiProperty({ type: [SushiIngredientDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SushiIngredientDto)
  ingredients: SushiIngredientDto[];
}