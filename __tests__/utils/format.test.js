import { formatCurrency, formatDate, formatRelativeTime } from '../../utils/format';

describe('Format Utils', () => {
  describe('formatCurrency', () => {
    it('formats PKR currency correctly', () => {
      expect(formatCurrency(1000, 'PKR')).toBe('₨ 1,000');
      expect(formatCurrency(1000000, 'PKR')).toBe('₨ 1,000,000');
    });

    it('formats USD currency correctly', () => {
      expect(formatCurrency(1000, 'USD')).toBe('$ 1,000');
      expect(formatCurrency(1500.50, 'USD')).toBe('$ 1,501');
    });

    it('handles zero and negative values', () => {
      expect(formatCurrency(0, 'PKR')).toBe('₨ 0');
      expect(formatCurrency(-500, 'PKR')).toBe('₨ -500');
    });

    it('defaults to PKR when currency code is not provided', () => {
      expect(formatCurrency(1000)).toBe('₨ 1,000');
    });
  });

  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2025-01-15');
      const formatted = formatDate(date);
      expect(formatted).toMatch(/Jan 15, 2025/);
    });

    it('handles string dates', () => {
      const formatted = formatDate('2025-01-15');
      expect(formatted).toMatch(/Jan 15, 2025/);
    });
  });

  describe('formatRelativeTime', () => {
    it('formats recent times correctly', () => {
      const now = new Date();
      const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
      expect(formatRelativeTime(fiveMinutesAgo)).toBe('5 minutes ago');
    });

    it('formats hours correctly', () => {
      const now = new Date();
      const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
      expect(formatRelativeTime(twoHoursAgo)).toBe('2 hours ago');
    });

    it('formats days correctly', () => {
      const now = new Date();
      const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
      expect(formatRelativeTime(threeDaysAgo)).toBe('3 days ago');
    });
  });
});

