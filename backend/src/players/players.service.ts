import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { FilterRequestDto } from '../common/dto/filter-request.dto.js';

@Injectable()
export class PlayersService {
  constructor(private readonly prisma: PrismaService) {}

  getPreviousPeriod(startDate: Date, endDate: Date) {
    const periodLength = endDate.getTime() - startDate.getTime();

    return {
      previousStartDate: new Date(startDate.getTime() - periodLength),
      previousEndDate: new Date(startDate),
    };
  }

  async getActivePlayers(startDate: Date, endDate: Date, marketId?: string) {
    return this.prisma.players.count({
      where: {
        is_test: false,
        market_id: marketId ? BigInt(marketId) : undefined,
        bets: {
          some: {
            status: 'settled',
            is_real_money: true,
            placed_at: {
              gte: startDate,
              lt: endDate,
            },
          },
        },
      },
    });
  }

  async getRegistrations(startDate: Date, endDate: Date, marketId?: string) {
    return this.prisma.players.count({
      where: {
        is_test: false,
        market_id: marketId ? BigInt(marketId) : undefined,
        registration_at: {
          gte: startDate,
          lt: endDate,
        },
      },
    });
  }

  async getFirstTimeDepositors(
    startDate: Date,
    endDate: Date,
    marketId?: string,
  ) {
    return this.prisma.players.count({
      where: {
        is_test: false,
        market_id: marketId ? BigInt(marketId) : undefined,
        first_deposit_at: {
          gte: startDate,
          lt: endDate,
        },
      },
    });
  }
  async getDailyActivePlayers(startDate: Date, endDate: Date) {
    const dailyValues = [];

    let day = new Date(startDate);

    while (day < endDate) {
      const tomorrow = new Date(day);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const activePlayers = await this.getActivePlayers(day, tomorrow);

      dailyValues.push({
        date: day.toISOString().slice(0, 10),
        value: activePlayers,
      });

      day = tomorrow;
    }

    return dailyValues;
  }
  async getDailyRegistrations(startDate: Date, endDate: Date) {
    const result = [];
    let day = new Date(startDate);

    while (day < endDate) {
      const tomorrow = new Date(day);
      tomorrow.setDate(day.getDate() + 1);

      result.push({
        date: day.toISOString().slice(0, 10),
        value: await this.getRegistrations(day, tomorrow),
      });

      day = tomorrow;
    }

    return result;
  }
  async getDailyFirstTimeDepositors(startDate: Date, endDate: Date) {
    const result = [];
    let day = new Date(startDate);

    while (day < endDate) {
      const tomorrow = new Date(day);
      tomorrow.setDate(day.getDate() + 1);

      result.push({
        date: day.toISOString().slice(0, 10),
        value: await this.getFirstTimeDepositors(day, tomorrow),
      });

      day = tomorrow;
    }

    return result;
  }
  async getSummary(filters: FilterRequestDto) {
    const endDate = filters.endDate ? new Date(filters.endDate) : new Date();

    endDate.setHours(0, 0, 0, 0);

    const startDate = filters.startDate
      ? new Date(filters.startDate)
      : new Date(endDate);

    if (!filters.startDate) {
      startDate.setDate(startDate.getDate() - 60);
    }

    const { previousStartDate, previousEndDate } = this.getPreviousPeriod(
      startDate,
      endDate,
    );

    const activePlayers = await this.getActivePlayers(
      startDate,
      endDate,
      filters.marketId,
    );
    const registrations = await this.getRegistrations(
      startDate,
      endDate,
      filters.marketId,
    );
    const firstTimeDepositors = await this.getFirstTimeDepositors(
      startDate,
      endDate,
      filters.marketId,
    );

    const previousActivePlayers = await this.getActivePlayers(
      previousStartDate,
      previousEndDate,
      filters.marketId,
    );

    const previousRegistrations = await this.getRegistrations(
      previousStartDate,
      previousEndDate,
      filters.marketId,
    );

    const previousFirstTimeDepositors = await this.getFirstTimeDepositors(
      previousStartDate,
      previousEndDate,
      filters.marketId,
    );

    return {
      activePlayers: {
        value: activePlayers,
        previousValue: previousActivePlayers,
      },
      registrations: {
        value: registrations,
        previousValue: previousRegistrations,
      },
      firstTimeDepositors: {
        value: firstTimeDepositors,
        previousValue: previousFirstTimeDepositors,
      },
    };
  }
}
