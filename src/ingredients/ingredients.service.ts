import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ingredient } from './ingredient.entity';
import { CreateIngredientDto } from './create-ingredient.dto';

@Injectable()
export class IngredientsService {
  constructor(
    @InjectRepository(Ingredient)
    private readonly repo: Repository<Ingredient>,
  ) {}

  create(dto: CreateIngredientDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const ingredient = await this.repo.findOneBy({ id });
    if (!ingredient) throw new NotFoundException('Ingredient not found');
    return ingredient;
  }

  async update(id: number, dto: CreateIngredientDto) {
    const ingredient = await this.findOne(id);
    ingredient.name = dto.name;
    return this.repo.save(ingredient);
  }

  async remove(id: number) {
    const ingredient = await this.findOne(id);
    await this.repo.remove(ingredient);
    return { deleted: true };
  }
}