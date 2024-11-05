import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { frCA, enUS } from 'date-fns/locale';
import {
  isDate,
  format as formatDate,
  formatRelative,
  formatDistance,
} from 'date-fns';

export const defaultNS = 'translation';
const locales = { fr: frCA, en: enUS };

i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    defaultNS,
    fallbackLng: 'fr',
    debug: true,
    supportedLngs: ['fr', 'en'],
    detection: {
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
      format: (
        value: Date,
        format: string = '',
        lng: string = 'fr'
      ): string => {
        if (isDate(value)) {
          const locale = locales[lng as keyof typeof locales];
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
    backend: {
      loadPath: '/locales/{{lng}}/translation.json',
    },
  });

export default i18n;
