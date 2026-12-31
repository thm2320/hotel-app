import { Controller, Get, UseGuards } from '@nestjs/common';
import { AdminDinnerService } from './admin-dinner.service';
import { AdminGuard } from './admin.guard';
import { DinnerCountsResponse } from './dto/dinner-counts-response.dto';

@Controller('admin/dinners')
@UseGuards(AdminGuard)
export class AdminDinnerController {
  constructor(private readonly adminDinnerService: AdminDinnerService) {}

  @Get('total')
  countDinners(): Promise<DinnerCountsResponse> {
    return this.adminDinnerService.countDinners();
  }
}
