import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Logger from './logger';

// Import translations
import en from '../locales/en.json';
import es from '../locales/es.json';

const LANGUAGE_KEY = '@app_language';

// Create i18n instance
const i18n = new I18n({
  en,
  es,
});

// Set default locale
i18n.defaultLocale = 'en';
i18n.locale = 'en';
i18n.enableFallback = true;

class I18nManager {
  constructor() {
    this.i18n = i18n;
    this.currentLocale = 'en';
    this.listeners = new Set();
    this.initialized = false;
  }

  /**
   * Initialize i18n with stored or device locale
   */
  async initialize() {
    try {
      // Try to get stored language preference
      const storedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
      
      if (storedLanguage) {
        this.currentLocale = storedLanguage;
        Logger.info('Using stored language', { language: storedLanguage });
      } else {
        // Use device locale
        const deviceLocale = Localization.locale.split('-')[0]; // Get language code (e.g., 'en' from 'en-US')
        const supportedLocale = this.getSupportedLocale(deviceLocale);
        this.currentLocale = supportedLocale;
        Logger.info('Using device language', { language: supportedLocale });
      }

      this.i18n.locale = this.currentLocale;
      this.initialized = true;
      this._notifyListeners();
    } catch (error) {
      Logger.error('Error initializing i18n', {}, error);
      this.i18n.locale = 'en';
      this.currentLocale = 'en';
      this.initialized = true;
    }
  }

  /**
   * Get supported locale or fallback to English
   */
  getSupportedLocale(locale) {
    const supportedLocales = ['en', 'es'];
    return supportedLocales.includes(locale) ? locale : 'en';
  }

  /**
   * Translate a key
   */
  t(key, options = {}) {
    return this.i18n.t(key, options);
  }

  /**
   * Change language
   */
  async changeLanguage(locale) {
    try {
      const supportedLocale = this.getSupportedLocale(locale);
      this.i18n.locale = supportedLocale;
      this.currentLocale = supportedLocale;
      
      await AsyncStorage.setItem(LANGUAGE_KEY, supportedLocale);
      Logger.info('Language changed', { language: supportedLocale });
      
      this._notifyListeners();
      return true;
    } catch (error) {
      Logger.error('Error changing language', { locale }, error);
      return false;
    }
  }

  /**
   * Get current locale
   */
  getCurrentLocale() {
    return this.currentLocale;
  }

  /**
   * Get available locales
   */
  getAvailableLocales() {
    return [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'es', name: 'Spanish', nativeName: 'Español' },
    ];
  }

  /**
   * Subscribe to language changes
   */
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Notify all listeners of language change
   */
  _notifyListeners() {
    this.listeners.forEach(listener => {
      try {
        listener(this.currentLocale);
      } catch (error) {
        Logger.error('Error in i18n listener', {}, error);
      }
    });
  }

  /**
   * Format number according to locale
   */
  formatNumber(number, options = {}) {
    try {
      return new Intl.NumberFormat(this.currentLocale, options).format(number);
    } catch (error) {
      return number.toString();
    }
  }

  /**
   * Format currency according to locale
   */
  formatCurrency(amount, currency = 'USD') {
    try {
      return new Intl.NumberFormat(this.currentLocale, {
        style: 'currency',
        currency,
      }).format(amount);
    } catch (error) {
      return `${currency} ${amount}`;
    }
  }

  /**
   * Format date according to locale
   */
  formatDate(date, options = {}) {
    try {
      return new Intl.DateTimeFormat(this.currentLocale, options).format(new Date(date));
    } catch (error) {
      return new Date(date).toLocaleDateString();
    }
  }

  /**
   * Format relative time (e.g., "2 hours ago")
   */
  formatRelativeTime(date) {
    try {
      const rtf = new Intl.RelativeTimeFormat(this.currentLocale, { numeric: 'auto' });
      const now = new Date();
      const past = new Date(date);
      const diffInSeconds = Math.floor((past - now) / 1000);

      if (Math.abs(diffInSeconds) < 60) {
        return rtf.format(diffInSeconds, 'second');
      } else if (Math.abs(diffInSeconds) < 3600) {
        return rtf.format(Math.floor(diffInSeconds / 60), 'minute');
      } else if (Math.abs(diffInSeconds) < 86400) {
        return rtf.format(Math.floor(diffInSeconds / 3600), 'hour');
      } else if (Math.abs(diffInSeconds) < 2592000) {
        return rtf.format(Math.floor(diffInSeconds / 86400), 'day');
      } else if (Math.abs(diffInSeconds) < 31536000) {
        return rtf.format(Math.floor(diffInSeconds / 2592000), 'month');
      } else {
        return rtf.format(Math.floor(diffInSeconds / 31536000), 'year');
      }
    } catch (error) {
      // Fallback to simple format
      const now = new Date();
      const past = new Date(date);
      const diffInMs = now - past;
      const diffInMinutes = Math.floor(diffInMs / 60000);
      
      if (diffInMinutes < 60) {
        return `${diffInMinutes} minutes ago`;
      } else if (diffInMinutes < 1440) {
        return `${Math.floor(diffInMinutes / 60)} hours ago`;
      } else {
        return `${Math.floor(diffInMinutes / 1440)} days ago`;
      }
    }
  }
}

export default new I18nManager();

