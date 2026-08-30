import { en } from './en.js';
import { fa } from './fa.js';

const translations = {
  en,
  fa
};

let currentLanguage = 'en';

// Initialize language from localStorage or default to English
export const initLanguage = () => {
  const savedLanguage = localStorage.getItem('samir-decor-art-language');
  if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'fa')) {
    currentLanguage = savedLanguage;
  }
  updateDocumentLangDir(currentLanguage);
};

// Get translation for a key
export const t = (key) => {
  const keys = key.split('.');
  let result = translations[currentLanguage];
  
  for (let i = 0; i < keys.length; i++) {
    if (result && typeof result === 'object') {
      result = result[keys[i]];
    } else {
      return key;
    }
  }
  
  return result || key;
};

// Change language
export const changeLanguage = (lang) => {
  if (lang !== 'en' && lang !== 'fa') return;
  
  currentLanguage = lang;
  localStorage.setItem('samir-decor-art-language', lang);
  updateDocumentLangDir(lang);
  
  // Trigger re-render by updating a global variable
  window.dispatchEvent(new Event('languageChange'));
};

// Update document language and direction
export const updateDocumentLangDir = (lang) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
};

// Get current language
export const getCurrentLanguage = () => currentLanguage;

// Export for use in components
export { translations };
