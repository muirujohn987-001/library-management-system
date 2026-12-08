import { Module } from '@nestjs/common';

import { BookingsController } from './bookings.controller.js';
import { AdminBookingsController } from './admin-bookings.controller.js';
import { BookingsService } from './bookings.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [
    BookingsController,
    AdminBookingsController,
  ],
  providers: [BookingsService],
})
export class BookingsModule {}