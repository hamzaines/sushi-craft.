import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SushiType } from './sushi-type.entity';
import { SushiTypeIngredient } from './sushi-type-ingredient.entity';
import { Ingredient } from '../ingredients/ingredient.entity';
import { CreateSushiTypeDto } from './create-sushi-type.dto';
import { Like } from 'typeorm';
import { QuerySushiTypeDto } from './query-sushi-type.dto';
import { BadRequestException } from '@nestjs/common';
import { CustomizeSushiDto } from './customize-sushi.dto';

@Injectable()
export class SushiTypesService {
  constructor(
    @InjectRepository(SushiType)
    private readonly repo: Repository<SushiType>,
    @InjectRepository(Ingredient)
    private readonly ingredientRepo: Repository<Ingredient>,
  ) {}

  private async buildLinks(dto: CreateSushiTypeDto) {
    const links: SushiTypeIngredient[] = [];
    for (const item of dto.ingredients) {
      const ingredient = await this.ingredientRepo.findOneBy({
        id: item.ingredientId,
      });
      if (!ingredient) {
        throw new NotFoundException(
          `Ingredient ${item.ingredientId} not found`,
        );
      }
      const link = new SushiTypeIngredient();
      link.ingredient = ingredient;
      link.isMandatory = item.isMandatory;
      links.push(link);
    }
    return links;
  }

  async create(dto: CreateSushiTypeDto) {
    const sushi = this.repo.create({
      name: dto.name,
      character: dto.character,
      maxIngredients: dto.maxIngredients ?? 3,
    });
    sushi.ingredientLinks = await this.buildLinks(dto);
    return this.repo.save(sushi);
  }

    async findAll(query: QuerySushiTypeDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const where: Record<string, unknown> = {};
    if (query.search) where.name = Like(`%${query.search}%`);
    if (query.character) where.character = query.character;

    const [data, total] = await this.repo.findAndCount({
      where,
      relations: { ingredientLinks: true },
      order: { [query.sortBy ?? 'id']: query.order ?? 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const sushi = await this.repo.findOne({
      where: { id },
      relations: { ingredientLinks: true },
    });
    if (!sushi) throw new NotFoundException('Sushi type not found');
    return sushi;
  }

  async update(id: number, dto: CreateSushiTypeDto) {
    const sushi = await this.findOne(id);
    sushi.name = dto.name;
    sushi.character = dto.character;
    sushi.maxIngredients = dto.maxIngredients ?? sushi.maxIngredients;
    await this.repo.manager.delete(SushiTypeIngredient, {
      sushiType: { id },
    });
    sushi.ingredientLinks = await this.buildLinks(dto);
    return this.repo.save(sushi);
  }

    async validateCustomization(id: number, dto: CustomizeSushiDto) {
    const sushi = await this.findOne(id);
    const add = dto.addIngredientIds ?? [];
    const remove = dto.removeIngredientIds ?? [];

    const baseIds = sushi.ingredientLinks.map((l) => l.ingredient.id);

    for (const ingId of remove) {
      const link = sushi.ingredientLinks.find((l) => l.ingredient.id === ingId);
      if (!link) {
        throw new BadRequestException(
          `Ingredient ${ingId} is not part of this sushi`,
        );
      }
      if (link.isMandatory) {
        throw new BadRequestException(
          `Ingredient "${link.ingredient.name}" is mandatory and cannot be removed`,
        );
      }
    }

    for (const ingId of add) {
      if (baseIds.includes(ingId)) {
        throw new BadRequestException(
          `Ingredient ${ingId} is already in this sushi`,
        );
      }
      const exists = await this.ingredientRepo.findOneBy({ id: ingId });
      if (!exists) {
        throw new NotFoundException(`Ingredient ${ingId} not found`);
      }
    }

    if (add.length > sushi.maxIngredients) {
      throw new BadRequestException(
        `You can add at most ${sushi.maxIngredients} ingredients`,
      );
    }

    const finalIngredients = sushi.ingredientLinks
      .filter((l) => !remove.includes(l.ingredient.id))
      .map((l) => l.ingredient.id)
      .concat(add);

    return { valid: true, finalIngredientIds: finalIngredients };
  }
  
  async remove(id: number) {
    const sushi = await this.findOne(id);
    await this.repo.remove(sushi);
    return { deleted: true };
  }
}