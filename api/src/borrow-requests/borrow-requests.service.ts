import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  // Create a borrow request
  async create(userId: string, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  // Update borrow request status
  async updateStatus(
    id: string,
    dto: UpdateBorrowRequestDto,
  ) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const allowedTransitions: Record<string, string[]> = {
      REQUESTED: ['APPROVED', 'REJECTED', 'CANCELLED'],
      APPROVED: ['BORROWED', 'CANCELLED'],
      BORROWED: ['RETURNED', 'OVERDUE'],
      OVERDUE: ['RETURNED'],
    };

    if (!allowedTransitions[request.status]?.includes(dto.status)) {
      throw new BadRequestException(
        `Cannot change status from ${request.status} to ${dto.status}`,
      );
    }

    const data: {
      status: 'APPROVED' | 'REJECTED' | 'BORROWED' | 'RETURNED' | 'OVERDUE' | 'CANCELLED';
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = {
      status: dto.status as
        | 'APPROVED'
        | 'REJECTED'
        | 'BORROWED'
        | 'RETURNED'
        | 'OVERDUE'
        | 'CANCELLED',
    };

    if (dto.status === 'APPROVED') {
      data.dueDate = dto.dueDate
        ? new Date(dto.dueDate)
        : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    }

    if (dto.status === 'RETURNED') {
      if (!request.dueDate) {
        throw new BadRequestException(
          'This borrow request has no due date',
        );
      }

      const returnDate = new Date();

      data.returnDate = returnDate;
      data.fineAmount = calculateFine(
        request.dueDate,
        returnDate,
        20,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
    });
  }

  // List all borrow requests (admin)
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
