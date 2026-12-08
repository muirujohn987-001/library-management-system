import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsNotEmpty()
  @IsUUID()
  bookId: string;
}
