import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { SushiTypeIngredient } from '../sushi-types/sushi-type-ingredient.entity';

@Entity()
export class Ingredient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @OneToMany(() => SushiTypeIngredient, (link) => link.ingredient)
  sushiTypeLinks: SushiTypeIngredient[];
    }