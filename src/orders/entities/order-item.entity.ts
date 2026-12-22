import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order.entity';
import { CustomSushi } from '../../custom-sushi/entities/custom-sushi.entity';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  order: Order;

  @ManyToOne(() => CustomSushi, { eager: true, onDelete: 'RESTRICT' })
  customSushi: CustomSushi;

  @Column({ type: 'int' })
  quantite: number;

  @Column({ type: 'float' })
  prixUnitaire: number;
}