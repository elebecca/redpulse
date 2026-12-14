import { Controller, Get } from '@nestjs/common';

@Controller('filters')
export class FiltersController {
  @Get('values')
  getValues() {
    return {
      markets: [],
    };
  }
}
