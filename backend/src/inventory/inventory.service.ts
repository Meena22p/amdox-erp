import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.inventoryItem.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  create(item: any) {
    return this.prisma.inventoryItem.create({
      data: {
        ...item,
        quantity: Number(item.quantity),
        price: Number(item.price),
      },
    });
  }

  remove(id: number) {
    return this.prisma.inventoryItem.delete({
      where: { id },
    });
  }
}
