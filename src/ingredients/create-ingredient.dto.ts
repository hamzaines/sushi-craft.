import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIngredientDto {
  @ApiProperty({ example: 'avocat' })
  @IsString()
  @IsNotEmpty()
  name: string;
}