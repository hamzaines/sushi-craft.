import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { OrderType } from '../enums/order.enum';

export class OrderItemDto {
  @ApiProperty({ example: 'uuid-du-custom-sushi' })
  @IsString()
  customSushiId: string;

  @ApiProperty({ example: 2 })
  @IsInt()
  @Min(1)
  quantite: number;
}

export class CreateOrderDto {
  @ApiProperty({ enum: OrderType, example: OrderType.DELIVERY })
  @IsEnum(OrderType)
  type: OrderType;

  @ApiPropertyOptional({ example: '12 rue de la Liberté, Tunis' })
  @IsOptional()
  @IsString()
  adresseLivraison?: string;

  @ApiProperty({ type: [OrderItemDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}