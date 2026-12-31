import { Controller, Get, Query } from '@nestjs/common';
import { RoomResponse } from './dto/room-response.dto';
import { GetAvailableRoomsQuery } from './dto/get-available-rooms-query.dto';
import { RoomService } from './room.service';

@Controller('rooms')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @Get()
  findAll(): Promise<RoomResponse[]> {
    return this.roomService.findAll();
  }

  @Get('available')
  findAvailable(
    @Query() query: GetAvailableRoomsQuery,
  ): Promise<RoomResponse[]> {
    return this.roomService.findAvailable(query);
  }
}
