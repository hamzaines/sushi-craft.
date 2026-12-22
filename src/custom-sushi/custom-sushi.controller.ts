import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { CustomSushiService } from './custom-sushi.service';
import { CreateCustomSushiDto } from './dto/create-custom-sushi.dto';
import { UpdateCustomSushiDto } from './dto/update-custom-sushi.dto';

@ApiTags('custom-sushi')
@Controller('custom-sushi')
export class CustomSushiController {
  constructor(private readonly customSushiService: CustomSushiService) {}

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
    @Body() dto: CreateCustomSushiDto,
  ) {
    return this.customSushiService.create(this.getUserId(userId), dto);
  }

  @Get()
  @ApiHeader({ name: 'x-user-id', required: true })
  findAll(@Headers('x-user-id') userId: string) {
    return this.customSushiService.findAllByUser(this.getUserId(userId));
  }

  @Get(':id')
  @ApiHeader({ name: 'x-user-id', required: true })
  findOne(@Headers('x-user-id') userId: string, @Param('id') id: string) {
    return this.customSushiService.findOne(id, this.getUserId(userId));
  }

  @Patch(':id/theme')
  @ApiHeader({ name: 'x-user-id', required: true })
  updateTheme(
    @Headers('x-user-id') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateCustomSushiDto,
  ) {
    return this.customSushiService.updateTheme(id, this.getUserId(userId), dto);
  }

  @Delete(':id')
  @ApiHeader({ name: 'x-user-id', required: true })
  remove(@Headers('x-user-id') userId: string, @Param('id') id: string) {
    return this.customSushiService.remove(id, this.getUserId(userId));
  }
}