import {
  Controller,
  Patch,
  Param,
  Body,
  UseGuards,
  Get,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@Controller('admin/borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('LIBRARIAN')
export class AdminBorrowRequestsController {
  constructor(
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  // List all borrow requests
  @Get()
  findAll() {
    return this.borrowRequestsService.findAll();
  }

  // Update a borrow request's status
  @Patch(':id')
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.borrowRequestsService.updateStatus(id, dto);
  }
}
