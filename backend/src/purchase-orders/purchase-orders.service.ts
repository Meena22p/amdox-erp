import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PurchaseOrdersService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.purchaseOrder.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  create(order: any) {
    return this.prisma.purchaseOrder.create({
      data: {
        supplierName: order.supplierName,
        itemName: order.itemName,
        quantity: Number(order.quantity),
        status: order.status || 'Pending',
      },
    });
  }

  update(id: number, order: any) {
    return this.prisma.purchaseOrder.update({
      where: { id },
      data: {
        supplierName: order.supplierName,
        itemName: order.itemName,
        quantity: order.quantity ? Number(order.quantity) : undefined,
        status: order.status,
      },
    });
  }

  remove(id: number) {
    return this.prisma.purchaseOrder.delete({
      where: { id },
    });
  }
}