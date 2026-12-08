import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    // Ensure the end time is after the start time
    if (endTime <= startTime) {
      throw new BadRequestException(
        'End time must be after start time',
      );
    }

    // Check whether the space exists and is active
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space || !space.isActive) {
      throw new NotFoundException(
        'Space not found or unavailable',
      );
    }

    // Check for overlapping confirmed bookings
    const conflictingBooking =
      await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          status: 'CONFIRMED',
          startTime: { lt: endTime },
          endTime: { gt: startTime },
        },
      });

    if (conflictingBooking) {
      throw new ConflictException(
        'This space is already booked during the selected time',
      );
    }

    // Create the booking
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        startTime,
        endTime,
        status: 'CONFIRMED',
      },
    });
    
  }
  async findAll() {
  return this.prisma.booking.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      space: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
}