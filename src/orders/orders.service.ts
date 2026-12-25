import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CustomSushi } from '../custom-sushi/entities/custom-sushi.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order.dto';
import { OrderStatus, OrderType } from './enums/order.enum';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,
    @InjectRepository(CustomSushi)
    private readonly customSushiRepo: Repository<CustomSushi>,
  ) {}

  async create(userId: string, dto: CreateOrderDto) {
    if (!userId) {
      throw new BadRequestException('Header x-user-id obligatoire');
    }

    const items: OrderItem[] = [];
    let total = 0;

    for (const itemDto of dto.items) {
      const sushi = await this.customSushiRepo.findOne({
        where: { id: itemDto.customSushiId, userId },
      });

      if (!sushi) {
        throw new NotFoundException(
          `CustomSushi ${itemDto.customSushiId} introuvable pour cet utilisateur`,
        );
      }

      total += sushi.prixTotal * itemDto.quantite;

      const orderItem = new OrderItem();
      orderItem.customSushi = sushi;
      orderItem.quantite = itemDto.quantite;
      orderItem.prixUnitaire = sushi.prixTotal;
      items.push(orderItem);
    }

    if (dto.type === OrderType.DELIVERY) {
      if (!dto.adresseLivraison) {
        throw new BadRequestException(
          'Adresse de livraison obligatoire pour une commande DELIVERY',
        );
      }
      if (total < 15) {
        throw new BadRequestException(
          `Minimum 15 DT pour la livraison (actuel : ${total} DT)`,
        );
      }
    }

    const order = this.orderRepo.create({
      userId,
      type: dto.type,
      adresseLivraison: dto.adresseLivraison,
      statut: OrderStatus.PENDING,
      total,
      items,
    });

    return this.orderRepo.save(order);
  }

  async findAll(
    userId: string,
    role?: string,
    filters?: {
      statut?: OrderStatus;
      type?: OrderType;
      page?: number;
      limit?: number;
    },
  ) {
    const page = filters?.page && filters.page > 0 ? filters.page : 1;
    const limit = filters?.limit && filters.limit > 0 ? filters.limit : 10;

    const query = this.orderRepo
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.items', 'items')
      .leftJoinAndSelect('items.customSushi', 'customSushi');

    const isStaffOrAdmin = role === 'ADMIN' || role === 'STAFF';
    if (!isStaffOrAdmin) {
      query.andWhere('order.userId = :userId', { userId });
    }

    if (filters?.statut) {
      query.andWhere('order.statut = :statut', { statut: filters.statut });
    }

    if (filters?.type) {
      query.andWhere('order.type = :type', { type: filters.type });
    }

    query.orderBy('order.createdAt', 'DESC');

    const [data, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, userId: string, role?: string) {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: { items: { customSushi: true } },
    });

    if (!order) {
      throw new NotFoundException('Commande introuvable');
    }

    const isStaffOrAdmin = role === 'ADMIN' || role === 'STAFF';
    if (!isStaffOrAdmin && order.userId !== userId) {
      throw new ForbiddenException('Accès refusé à cette commande');
    }

    return order;
  }

  async updateStatus(id: string, dto: UpdateOrderStatusDto, role?: string) {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) {
      throw new NotFoundException('Commande introuvable');
    }

    if (dto.statut === OrderStatus.CANCELLED) {
      if (
        order.statut === OrderStatus.READY ||
        order.statut === OrderStatus.DELIVERED ||
        order.statut === OrderStatus.PICKED_UP
      ) {
        throw new BadRequestException(
          'Impossible d’annuler une commande prête ou déjà livrée/récupérée',
        );
      }
    }

    order.statut = dto.statut;
    return this.orderRepo.save(order);
  }

  async cancelByClient(id: string, userId: string) {
    const order = await this.findOne(id, userId, 'CLIENT');

    if (order.statut !== OrderStatus.PENDING) {
      throw new BadRequestException(
        'Annulation possible uniquement si le statut est PENDING',
      );
    }

    order.statut = OrderStatus.CANCELLED;
    return this.orderRepo.save(order);
  }
}