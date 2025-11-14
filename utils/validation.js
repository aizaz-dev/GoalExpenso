/**
 * Validation Utilities
 * Reusable validation functions for forms and inputs
 */

import Config from '../constants/config';

export const ValidationUtils = {
  /**
   * Validate email address
   */
  isValidEmail: (email) => {
    if (!email) return false;
    return Config.VALIDATION.EMAIL_REGEX.test(email.trim());
  },

  /**
   * Validate password
   */
  isValidPassword: (password) => {
    if (!password) return false;
    const { MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH } = Config.AUTH;
    return (
      password.length >= MIN_PASSWORD_LENGTH &&
      password.length <= MAX_PASSWORD_LENGTH
    );
  },

  /**
   * Validate name (full name, first name, last name)
   */
  isValidName: (name) => {
    if (!name) return false;
    const trimmed = name.trim();
    const { MIN_NAME_LENGTH, MAX_NAME_LENGTH } = Config.VALIDATION;
    return (
      trimmed.length >= MIN_NAME_LENGTH &&
      trimmed.length <= MAX_NAME_LENGTH &&
      /^[a-zA-Z\s'-]+$/.test(trimmed)
    );
  },

  /**
   * Validate phone number
   */
  isValidPhone: (phone) => {
    if (!phone) return false;
    return Config.VALIDATION.PHONE_REGEX.test(phone.trim());
  },

  /**
   * Validate amount (for goals, transactions)
   */
  isValidAmount: (amount) => {
    if (amount === null || amount === undefined || amount === '') return false;
    const num = Number(amount);
    const { MIN_AMOUNT, MAX_AMOUNT } = Config.GOALS;
    return (
      !isNaN(num) &&
      num >= MIN_AMOUNT &&
      num <= MAX_AMOUNT
    );
  },

  /**
   * Validate required field
   */
  isRequired: (value) => {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (typeof value === 'number') return !isNaN(value);
    return Boolean(value);
  },

  /**
   * Get password strength
   * Returns: weak, fair, good, strong
   */
  getPasswordStrength: (password) => {
    if (!password) return 'weak';

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    if (strength <= 1) return 'weak';
    if (strength === 2) return 'fair';
    if (strength === 3) return 'good';
    return 'strong';
  },

  /**
   * Validate URL
   */
  isValidUrl: (url) => {
    if (!url) return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Sanitize input (remove extra whitespace, trim)
   */
  sanitizeInput: (input) => {
    if (typeof input !== 'string') return input;
    return input.trim().replace(/\s+/g, ' ');
  },
};

export default ValidationUtils;




