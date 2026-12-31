import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Booking, BookingStatus, Room } from '../entities';
import { RoomResponse } from './dto/room-response.dto';
import { GetAvailableRoomsQuery } from './dto/get-available-rooms-query.dto';

@Injectable()
export class RoomService {
  constructor(private readonly em: EntityManager) {}

  async findAll(): Promise<RoomResponse[]> {
    const rooms = await this.em.find(Room, {}, { orderBy: { name: 'asc' } });
    return rooms.map((r) => this.formatRoom(r));
  }

  async findAvailable(query: GetAvailableRoomsQuery): Promise<RoomResponse[]> {
    const booked = await this.em.find(Booking, {
      status: BookingStatus.Active,
      checkIn: { $lt: query.to },
      checkOut: { $gt: query.from },
    });
    const bookedIds = [...new Set(booked.map((b) => b.room.id))];
    const rooms = await this.em.find(
      Room,
      bookedIds.length ? { id: { $nin: bookedIds } } : {},
      { orderBy: { name: 'asc' } },
    );
    return rooms.map((r) => this.formatRoom(r));
  }

  private formatRoom({ id, name, capacity }: Room): RoomResponse {
    return { id, name, capacity };
  }
}
