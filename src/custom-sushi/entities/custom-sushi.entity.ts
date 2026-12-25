import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Theme } from '../enums/theme.enum';

@Entity('custom_sushis')
export class CustomSushi {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  sushiTypeId: string;

  @Column()
  nomPersonnalise: string;

  @Column({ type: 'varchar' })
  theme: Theme;

  @Column({ type: 'float' })
  prixTotal: number;

  @Column({ type: 'simple-json' })
  ingredientIds: string[];

  @Column({ default: false })
  hasAllergen: boolean;

  @CreateDateColumn()
  createdAt: Date;
}