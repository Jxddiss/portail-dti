import { ComponentProps, FC } from 'react';
import { Switch } from '../ui/switch';
import { SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar';
import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type Props = ComponentProps<typeof Switch>;

const LanguageToggle: FC<Props> = ({}) => {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = () => {
    const language = i18n.language;
    i18n.changeLanguage(language === 'fr' ? 'en' : 'fr');
  };

  return (
    <>
      <SidebarMenuItem>
        <SidebarMenuButton
          tooltip={t('sidebar.language')}
          onClick={handleLanguageChange}
        >
          <Globe />
          <span>{t('sidebar.language')}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </>
  );
};

export { LanguageToggle };
