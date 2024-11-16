import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { frCA, enUS, Locale } from 'date-fns/locale';
import {
  isDate,
  format as formatDate,
  formatRelative,
  formatDistance,
} from 'date-fns';

import frTranslate from './resource.fr';
import enTranslate from './resource.en';

export const defaultNS = 'translation';

export type Language = 'fr' | 'en';

export const locales: Record<Language, Locale> = { fr: frCA, en: enUS };

export type Translation = typeof frTranslate & typeof enTranslate;

export const resources: Record<Language, { translation: Translation }> = {
  fr: { translation: frTranslate },
  en: { translation: enTranslate },
};

i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false,
      format: (
        value: Date,
        format: string = '',
        lng: string = 'fr'
      ): string => {
        if (isDate(value)) {
          const locale = locales[lng as keyof typeof locales];
          if (format === 'abbreviate')
            return formatDate(value, 'EEE', { locale });
          if (format === 'day') return formatDate(value, 'EEEE', { locale });
          if (format === 'short') return formatDate(value, 'P', { locale });
          if (format === 'long') return formatDate(value, 'PPP', { locale });
          if (format === 'relative')
            return formatRelative(value, new Date(), { locale });
          if (format === 'ago')
            return formatDistance(value, new Date(), {
              locale,
              addSuffix: true,
            });

          return formatDate(value, format, { locale });
        }
        return '';
      },
    },
  });

export default i18n;
