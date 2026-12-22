import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomSushi } from './entities/custom-sushi.entity';
import { CreateCustomSushiDto } from './dto/create-custom-sushi.dto';
import { UpdateCustomSushiDto } from './dto/update-custom-sushi.dto';
import { CatalogStubService } from './catalog.stub.service';

@Injectable()
export class CustomSushiService {
  constructor(
    @InjectRepository(CustomSushi)
    private readonly repo: Repository<CustomSushi>,
    private readonly catalog: CatalogStubService,
  ) {}

  async create(userId: string, dto: CreateCustomSushiDto) {
    const sushiType = this.catalog.getSushiType(dto.sushiTypeId);
    const chosen = this.catalog.getIngredients(dto.ingredientIds);

    // 1) Pas de doublons d'ingrédients
    const uniqueIds = new Set(dto.ingredientIds);
    if (uniqueIds.size !== dto.ingredientIds.length) {
      throw new BadRequestException('Ingrédients en double interdits');
    }

    // 2) Respecter maxIngredients
    if (chosen.length > sushiType.maxIngredients) {
      throw new BadRequestException(
        `Trop d'ingrédients pour ${sushiType.nom} : max ${sushiType.maxIngredients}`,
      );
    }

    // 3) Ingrédients obligatoires présents
    for (const reqId of sushiType.requiredIngredientIds) {
      if (!uniqueIds.has(reqId)) {
        throw new BadRequestException(
          `Ingrédient obligatoire manquant : ${reqId}`,
        );
      }
    }

    // 4) Au moins un ingrédient optionnel
    const requiredSet = new Set(sushiType.requiredIngredientIds);
    const optionalChosen = chosen.filter((i) => !requiredSet.has(i.id));
    if (optionalChosen.length === 0) {
      throw new BadRequestException(
        'Choisissez au moins un ingrédient optionnel',
      );
    }

    // 5) Calcul du prix : prixBase + optionnels
    const prixTotal =
      sushiType.prixBase +
      optionalChosen.reduce((sum, ing) => sum + ing.prix, 0);

    // 6) Allergènes
    const hasAllergen = chosen.some((ing) => ing.isAllergen);

    // 7) Sauvegarde en base
    const custom = this.repo.create({
      userId,
      sushiTypeId: dto.sushiTypeId,
      nomPersonnalise: dto.nomPersonnalise,
      theme: dto.theme,
      prixTotal,
      ingredientIds: [...uniqueIds],
      hasAllergen,
    });

    const saved = await this.repo.save(custom);

    return {
      ...saved,
      warning: hasAllergen
        ? '⚠️ Attention : ce sushi contient au moins un allergène'
        : null,
    };
  }

  findAllByUser(userId: string) {
    return this.repo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string) {
    const item = await this.repo.findOne({ where: { id, userId } });
    if (!item) {
      throw new NotFoundException('Sushi personnalisé introuvable');
    }
    return item;
  }

  async updateTheme(id: string, userId: string, dto: UpdateCustomSushiDto) {
    const item = await this.findOne(id, userId);
    item.theme = dto.theme;
    return this.repo.save(item);
  }

  async remove(id: string, userId: string) {
    const item = await this.findOne(id, userId);
    await this.repo.remove(item);
    return { deleted: true, id };
  }
}