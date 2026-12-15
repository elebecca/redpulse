import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class FiltersService {
  constructor(private readonly prisma: PrismaService) {}

  async getMarkets() {
    const markets = await this.prisma.markets.findMany({
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: 'asc',
      },
    });

    return markets.map((market) => ({
      id: market.id.toString(),
      name: market.name,
    }));
  }
}
