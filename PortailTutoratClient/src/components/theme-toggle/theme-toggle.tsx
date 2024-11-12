import { ComponentProps, FC } from 'react';
import { Switch } from '../ui/switch';
import { SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../providers/theme-provider';
import { useTranslation } from 'react-i18next';

type Props = ComponentProps<typeof Switch>;

const ThemeToggle: FC<Props> = ({}) => {
  const { theme, setTheme } = useTheme();

  const { t } = useTranslation();

  const handleChangeTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const label =
    theme === 'dark' ? t('sidebar.dark_theme') : t('sidebar.light_theme');
  const Icon = theme === 'dark' ? Moon : Sun;

  return (
    <>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip={label} onClick={handleChangeTheme}>
          <Icon />
          <span>{label}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </>
  );
};

export { ThemeToggle };
