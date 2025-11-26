import { format, parseISO, isValid, startOfMonth, endOfMonth, startOfWeek, endOfWeek, subMonths, subDays } from 'date-fns';

/**
 * Format a date string to a display format
 */
export const formatDate = (dateString: string, formatStr: string = 'MMM dd, yyyy'): string => {
  try {
    const date = parseISO(dateString);
    if (!isValid(date)) return dateString;
    return format(date, formatStr);
  } catch {
    return dateString;
  }
};

/**
 * Format a date for API requests (yyyy-MM-dd)
 */
export const formatDateForApi = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

/**
 * Get today's date in API format
 */
export const getTodayDate = (): string => {
  return formatDateForApi(new Date());
};

/**
 * Get date range for current week
 */
export const getCurrentWeekRange = (): { start: string; end: string } => {
  const now = new Date();
  return {
    start: formatDateForApi(startOfWeek(now, { weekStartsOn: 1 })),
    end: formatDateForApi(endOfWeek(now, { weekStartsOn: 1 })),
  };
};

/**
 * Get date range for current month
 */
export const getCurrentMonthRange = (): { start: string; end: string } => {
  const now = new Date();
  return {
    start: formatDateForApi(startOfMonth(now)),
    end: formatDateForApi(endOfMonth(now)),
  };
};

/**
 * Get date range for last N days
 */
export const getLastNDaysRange = (days: number): { start: string; end: string } => {
  const now = new Date();
  return {
    start: formatDateForApi(subDays(now, days)),
    end: formatDateForApi(now),
  };
};

/**
 * Get date range for last N months
 */
export const getLastNMonthsRange = (months: number): { start: string; end: string } => {
  const now = new Date();
  return {
    start: formatDateForApi(startOfMonth(subMonths(now, months))),
    end: formatDateForApi(endOfMonth(now)),
  };
};

/**
 * Check if a date string is valid
 */
export const isValidDate = (dateString: string): boolean => {
  const date = parseISO(dateString);
  return isValid(date);
};

/**
 * Get relative time description
 */
export const getRelativeTime = (dateString: string): string => {
  const date = parseISO(dateString);
  const now = new Date();
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
  return `${Math.floor(diffInDays / 365)} years ago`;
};
