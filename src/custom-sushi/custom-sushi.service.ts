import { Injectable } from '@nestjs/common';
import { CreateCustomSushiDto } from './dto/create-custom-sushi.dto.js';
import { UpdateCustomSushiDto } from './dto/update-custom-sushi.dto.js';

@Injectable()
export class CustomSushiService {
  create(createCustomSushiDto: CreateCustomSushiDto) {
    return 'This action adds a new customSushi';
  }

  findAll() {
    return `This action returns all customSushi`;
  }

  findOne(id: number) {
    return `This action returns a #${id} customSushi`;
  }

  update(id: number, updateCustomSushiDto: UpdateCustomSushiDto) {
    return `This action updates a #${id} customSushi`;
  }

  remove(id: number) {
    return `This action removes a #${id} customSushi`;
  }
}
