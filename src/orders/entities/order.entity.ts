import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OrderStatus, OrderType } from '../enums/order.enum';
import { OrderItem } from './order-item.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ type: 'varchar', default: OrderType.PICKUP })
  type: OrderType;

  @Column({ type: 'varchar', default: OrderStatus.PENDING })
  statut: OrderStatus;

  @Column({ type: 'float', default: 0 })
  total: number;

  @Column({ nullable: true })
  adresseLivraison?: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: OrderItem[];

  @CreateDateColumn()
  createdAt: Date;
}