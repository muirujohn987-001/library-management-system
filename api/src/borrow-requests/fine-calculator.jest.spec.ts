import { describe, it, expect } from '@jest/globals';
import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('returns zero when a book is returned on the due date', () => {
    const dueDate = new Date('2026-12-10T00:00:00.000Z');
    const returnDate = new Date('2026-12-10T00:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 20)).toBe(0);
  });

  it('calculates the fine for overdue days', () => {
    const dueDate = new Date('2026-12-10T00:00:00.000Z');
    const returnDate = new Date('2026-12-13T00:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 20)).toBe(60);
  });
});
