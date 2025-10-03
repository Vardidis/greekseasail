import translations from './translations.json';
import React from 'react';

/**
 * Language Detection and Translation Utilities
 * Single Responsibility: Handles language detection and text translation
 */

/**
 * Detect user's preferred language from browser
 * @returns {string} Language code ('el' for Greek, 'en' for others)
 */
export const detectLanguage = () => {
  if (typeof window === 'undefined') {
    return 'en'; // Default for SSR
  }
  
  const browserLang = navigator.language || navigator.languages?.[0] || 'en';
  const langCode = browserLang.split('-')[0].toLowerCase();
  
  // Return Greek for Greek users, English for everyone else
  return langCode === 'el' ? 'el' : 'en';
};

/**
 * Get translation for a key in the current language
 * @param {string} key - Translation key
 * @param {string} lang - Language code (optional, will auto-detect if not provided)
 * @returns {string} Translated text
 */
export const getTranslation = (key, lang = null) => {
  const language = lang || detectLanguage();
  return translations[language]?.[key] || translations['en'][key] || key;
};

/**
 * Hook for using translations in React components
 * @returns {object} Translation functions and current language
 */
export const useTranslations = () => {
  const [language, setLanguage] = React.useState('en');
  
  React.useEffect(() => {
    setLanguage(detectLanguage());
  }, []);
  
  const t = (key) => getTranslation(key, language);
  
  return {
    t,
    language,
    setLanguage
  };
};
