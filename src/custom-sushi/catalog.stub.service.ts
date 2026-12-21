import { Injectable, NotFoundException } from '@nestjs/common';

export interface StubSushiType {
  id: string;
  nom: string;
  prixBase: number;
  maxIngredients: number;
  requiredIngredientIds: string[];
}

export interface StubIngredient {
  id: string;
  nom: string;
  prix: number;
  isAllergen: boolean;
}

@Injectable()
export class CatalogStubService {
  private readonly sushiTypes: StubSushiType[] = [
    {
      id: 'type-maki',
      nom: 'Maki',
      prixBase: 5,
      maxIngredients: 4,
      requiredIngredientIds: ['ing-riz', 'ing-nori'],
    },
    {
      id: 'type-nigiri',
      nom: 'Nigiri',
      prixBase: 6,
      maxIngredients: 3,
      requiredIngredientIds: ['ing-riz'],
    },
  ];

  private readonly ingredients: StubIngredient[] = [
    { id: 'ing-riz', nom: 'Riz', prix: 0, isAllergen: false },
    { id: 'ing-nori', nom: 'Nori (algue)', prix: 0, isAllergen: false },
    { id: 'ing-saumon', nom: 'Saumon', prix: 3, isAllergen: true },
    { id: 'ing-avocat', nom: 'Avocat', prix: 2, isAllergen: false },
    { id: 'ing-concombre', nom: 'Concombre', prix: 1, isAllergen: false },
    { id: 'ing-cream-cheese', nom: 'Cream Cheese', prix: 2, isAllergen: true },
  ];

  getSushiType(id: string): StubSushiType {
    const type = this.sushiTypes.find((t) => t.id === id);
    if (!type) {
      throw new NotFoundException(`Type de sushi introuvable : ${id}`);
    }
    return type;
  }

  getIngredients(ids: string[]): StubIngredient[] {
    const uniqueIds = [...new Set(ids)];
    const found = uniqueIds
      .map((id) => this.ingredients.find((i) => i.id === id))
      .filter((i): i is StubIngredient => Boolean(i));

    if (found.length !== uniqueIds.length) {
      throw new NotFoundException('Un ou plusieurs ingrédients introuvables');
    }
    return found;
  }
}