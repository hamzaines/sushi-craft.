import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { SushiType } from './sushi-type.entity';
import { Ingredient } from '../ingredients/ingredient.entity';

@Entity()
export class SushiTypeIngredient {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => SushiType, (sushiType) => sushiType.ingredientLinks, {
    onDelete: 'CASCADE',
  })
  sushiType: SushiType;

  @ManyToOne(() => Ingredient, (ingredient) => ingredient.sushiTypeLinks, {
    eager: true,
  })
  ingredient: Ingredient;

  @Column({ default: false })
  isMandatory: boolean;
}