import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { SushiTypesService } from './sushi-types.service';
import { CreateSushiTypeDto } from './create-sushi-type.dto';
import { QuerySushiTypeDto } from './query-sushi-type.dto';
import { CustomizeSushiDto } from './customize-sushi.dto';

@Controller('sushi-types')
export class SushiTypesController {
  constructor(private readonly service: SushiTypesService) {}

  @Post()
  create(@Body() dto: CreateSushiTypeDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(@Query() query: QuerySushiTypeDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

    @Post(':id/validate-customization')
  validateCustomization(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CustomizeSushiDto,
  ) {
    return this.service.validateCustomization(id, dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateSushiTypeDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}