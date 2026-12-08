import { Module } from '@nestjs/common';
import { BorrowRequestsController } from './borrow-requests.controller.js';
import { AdminBorrowRequestsController } from './admin-borrow-requests.controller.js';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [
    BorrowRequestsController,
    AdminBorrowRequestsController,
  ],
  providers: [BorrowRequestsService],
})
export class BorrowRequestsModule {}
