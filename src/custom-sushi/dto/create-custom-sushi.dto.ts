import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { Theme } from '../enums/theme.enum.js';


export class CreateCustomSushiDto {
  @IsString()
  @IsNotEmpty()
  sushiTypeId: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  nomPersonnalise: string;

  @IsEnum(Theme)
  theme: Theme;

  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  ingredientIds: string[];
}