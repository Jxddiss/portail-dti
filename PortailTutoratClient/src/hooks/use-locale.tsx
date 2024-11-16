import { locales } from '@/i18n';
import { useTranslation } from 'react-i18next';

const useLocale = () => {
  const { i18n } = useTranslation();

  const locale = locales[i18n.language as keyof typeof locales];

  return locale;
};

export { useLocale };
