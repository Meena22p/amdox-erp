import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.employee.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  create(employee: any) {
    return this.prisma.employee.create({
      data: employee,
    });
  }

  update(id: number, employee: any) {
    return this.prisma.employee.update({
      where: { id },
      data: employee,
    });
  }

  remove(id: number) {
    return this.prisma.employee.delete({
      where: { id },
    });
  }
}