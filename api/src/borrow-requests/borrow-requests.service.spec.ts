import { Test, TestingModule } from '@nestjs/testing';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('BorrowRequestsService', () => {
  let service: BorrowRequestsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        {
          provide: PrismaService,
          useValue: {
            book: {
              findUnique: vi.fn(),
            },
            borrowRequest: {
              create: vi.fn(),
              findUnique: vi.fn(),
              update: vi.fn(),
              findMany: vi.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<BorrowRequestsService>(BorrowRequestsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});