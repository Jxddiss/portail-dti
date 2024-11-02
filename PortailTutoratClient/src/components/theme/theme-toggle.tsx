import { ComponentProps, FC } from 'react';
import { Switch } from '../ui/switch';
import { SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './theme-provider';

type Props = ComponentProps<typeof Switch>;

const ThemeToggle: FC<Props> = ({}) => {
  const { theme, setTheme } = useTheme();

  const handleChangeTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const label = theme === 'dark' ? 'Thème sombre' : 'Thème clair';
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
