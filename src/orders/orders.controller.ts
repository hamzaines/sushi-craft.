import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order.dto';
import { OrderStatus, OrderType } from './enums/order.enum';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  private getUserId(userId?: string): string {
    if (!userId) {
      throw new BadRequestException(
        'Header x-user-id obligatoire (temporaire avant JWT)',
      );
    }
    return userId;
  }

  @Post()
  @ApiHeader({ name: 'x-user-id', required: true })
  create(
    @Headers('x-user-id') userId: string,
    @Body() dto: CreateOrderDto,
  ) {
    return this.ordersService.create(this.getUserId(userId), dto);
  }

  @Get()
  @ApiHeader({ name: 'x-user-id', required: true })
  @ApiHeader({ name: 'x-user-role', required: false })
  findAll(
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') role?: string,
    @Query('statut') statut?: OrderStatus,
    @Query('type') type?: OrderType,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.ordersService.findAll(this.getUserId(userId), role, {
      statut,
      type,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
    });
  }

  @Get(':id')
  @ApiHeader({ name: 'x-user-id', required: true })
  @ApiHeader({ name: 'x-user-role', required: false })
  findOne(
    @Param('id') id: string,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') role?: string,
  ) {
    return this.ordersService.findOne(id, this.getUserId(userId), role);
  }

  @Patch(':id/status')
  @ApiHeader({ name: 'x-user-role', required: false })
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
    @Headers('x-user-role') role?: string,
  ) {
    return this.ordersService.updateStatus(id, dto, role);
  }

  @Patch(':id/cancel')
  @ApiHeader({ name: 'x-user-id', required: true })
  cancel(
    @Param('id') id: string,
    @Headers('x-user-id') userId: string,
  ) {
    return this.ordersService.cancelByClient(id, this.getUserId(userId));
  }
}