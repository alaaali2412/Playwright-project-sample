export interface DateParts {
  dd: string;
  mm: string;
  yyyy: string;
}

/**
 * Returns the next Sunday date parts.
 * If today is Sunday, it returns the upcoming Sunday, not today.
 */
export function getNextSunday(): DateParts {
  const today = new Date();

  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const dayOfWeek = today.getDay();

  // Calculate days until next Sunday
  const daysUntilNextSunday = dayOfWeek === 0 ? 7 : 7 - dayOfWeek;

  const nextSunday = new Date(today);
  nextSunday.setDate(today.getDate() + daysUntilNextSunday);

  return {
    dd: String(nextSunday.getDate()).padStart(2, '0'),
    mm: String(nextSunday.getMonth() + 1).padStart(2, '0'),
    yyyy: String(nextSunday.getFullYear()),
  };
}
