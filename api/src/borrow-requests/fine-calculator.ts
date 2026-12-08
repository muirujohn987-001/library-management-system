export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  dailyFine: number,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const overdueMilliseconds =
    returnDate.getTime() - dueDate.getTime();

  if (overdueMilliseconds <= 0) {
    return 0;
  }

  const overdueDays = Math.ceil(
    overdueMilliseconds / millisecondsPerDay,
  );

  return overdueDays * dailyFine;
}
