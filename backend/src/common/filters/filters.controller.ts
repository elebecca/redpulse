import { Controller, Get } from '@nestjs/common';
import { FiltersService } from './filters.service.js';

@Controller('filters')
export class FiltersController {
  constructor(private readonly filtersService: FiltersService) {}

  @Get('values')
  async getValues() {
    const markets = await this.filtersService.getMarkets();

    return {
      markets,
    };
  }
}
