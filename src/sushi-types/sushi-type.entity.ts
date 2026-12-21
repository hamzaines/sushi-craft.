import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { SushiTypeIngredient } from './sushi-type-ingredient.entity';

@Entity()
export class SushiType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  character: string;

  @Column({ default: 3 })
  maxIngredients: number;

  @OneToMany(() => SushiTypeIngredient, (link) => link.sushiType, {
    cascade: true,
  })
  ingredientLinks: SushiTypeIngredient[];
}