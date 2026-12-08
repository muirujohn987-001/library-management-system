import { IsIn, IsOptional, IsDateString } from 'class-validator';

export class UpdateBorrowRequestDto {
  @IsIn([
    'APPROVED',
    'REJECTED',
    'BORROWED',
    'RETURNED',
    'OVERDUE',
    'CANCELLED',
  ])
  status: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
