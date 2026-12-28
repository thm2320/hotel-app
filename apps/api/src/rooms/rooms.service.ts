import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Booking, BookingStatus, Room } from '../entities';
import { RoomResponse } from './dto/room-response.dto';
import { GetAvailableRoomsQuery } from './dto/get-available-rooms-query.dto';

@Injectable()
export class RoomsService {
  constructor(private readonly em: EntityManager) {}

  async findAvailable(query: GetAvailableRoomsQuery): Promise<RoomResponse[]> {
    const booked = await this.em.find(
      Booking,
      {
        status: BookingStatus.Active,
        checkIn: { $lt: query.to },
        checkOut: { $gt: query.from },
      },
      { populate: ['room.id'] },
    );
    const bookedIds = [...new Set(booked.map((b) => b.room.id))];
    const rooms = await this.em.find(
      Room,
      bookedIds.length ? { id: { $nin: bookedIds } } : {},
      { orderBy: { name: 'asc' } },
    );
    return rooms.map((r) => ({
      id: r.id,
      name: r.name,
      capacity: r.capacity,
    }));
  }
}
