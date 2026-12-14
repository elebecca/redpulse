import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class FiltersService {
  constructor(private readonly prisma: PrismaService) {}

  async getMarkets() {
    return this.prisma.markets.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }
}
