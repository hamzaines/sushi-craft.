import { BadRequestException } from '@nestjs/common';
import { SushiTypesService } from './sushi-types.service';

describe('SushiTypesService - validateCustomization', () => {
  const riz = { id: 1, name: 'riz' };
  const nori = { id: 2, name: 'nori' };
  const avocat = { id: 3, name: 'avocat' };

  const sushi = {
    id: 1,
    name: 'Sushi Hello Kitty',
    maxIngredients: 2,
    ingredientLinks: [
      { ingredient: riz, isMandatory: true },
      { ingredient: nori, isMandatory: true },
      { ingredient: avocat, isMandatory: false },
    ],
  };

  let service: SushiTypesService;

  beforeEach(() => {
    const sushiRepo = { findOne: jest.fn().mockResolvedValue(sushi) };
    const ingredientRepo = {
      findOneBy: jest.fn().mockResolvedValue({ id: 6, name: 'thon' }),
    };
    service = new SushiTypesService(sushiRepo as any, ingredientRepo as any);
  });

  it('accepts a valid customization', async () => {
    const result = await service.validateCustomization(1, {
      addIngredientIds: [6],
      removeIngredientIds: [3],
    });
    expect(result.valid).toBe(true);
    expect(result.finalIngredientIds).toEqual([1, 2, 6]);
  });

  it('refuses to remove a mandatory ingredient', async () => {
    await expect(
      service.validateCustomization(1, { removeIngredientIds: [1] }),
    ).rejects.toThrow(BadRequestException);
  });

  it('refuses to remove an ingredient not in the sushi', async () => {
    await expect(
      service.validateCustomization(1, { removeIngredientIds: [4] }),
    ).rejects.toThrow(BadRequestException);
  });

  it('refuses to add more than maxIngredients', async () => {
    await expect(
      service.validateCustomization(1, { addIngredientIds: [4, 5, 6] }),
    ).rejects.toThrow(BadRequestException);
  });
});