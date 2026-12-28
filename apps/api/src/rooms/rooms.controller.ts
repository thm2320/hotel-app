import { Controller, Get, Query } from '@nestjs/common';
import { RoomResponse } from './dto/room-response.dto';
import { GetAvailableRoomsQuery } from './dto/get-available-rooms-query.dto';
import { RoomsService } from './rooms.service';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Get('available')
  findAvailable(
    @Query() query: GetAvailableRoomsQuery,
  ): Promise<RoomResponse[]> {
    return this.roomsService.findAvailable(query);
  }
}
