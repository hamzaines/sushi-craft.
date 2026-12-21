import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CustomSushiService } from './custom-sushi.service.js';
import { CreateCustomSushiDto } from './dto/create-custom-sushi.dto.js';
import { UpdateCustomSushiDto } from './dto/update-custom-sushi.dto.js';

@Controller('custom-sushi')
export class CustomSushiController {
  constructor(private readonly customSushiService: CustomSushiService) {}

  @Post()
  create(@Body() createCustomSushiDto: CreateCustomSushiDto) {
    return this.customSushiService.create(createCustomSushiDto);
  }

  @Get()
  findAll() {
    return this.customSushiService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.customSushiService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCustomSushiDto: UpdateCustomSushiDto) {
    return this.customSushiService.update(+id, updateCustomSushiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.customSushiService.remove(+id);
  }
}
