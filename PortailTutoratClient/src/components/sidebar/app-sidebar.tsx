import { NavMain } from '@/components/sidebar/nav-main';
import { NavUser } from '@/components/sidebar/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import { sidebarData } from './app-sidebar.data';
import { ComponentProps, FC } from 'react';

type Props = ComponentProps<typeof Sidebar>;

const AppSidebar: FC<Props> = ({ ...props }) => {
  const { open, isMobile } = useSidebar();

  const logoStyle =
    !open && !isMobile
      ? 'w-8 aspect-square transition-all'
      : 'w-12 aspect-square transition-all';

  return (
    <Sidebar variant='inset' collapsible='icon' {...props}>
      <SidebarHeader>
        <Button variant={'ghost'} size={'icon'} className={logoStyle}>
          <img src='/tutorat_logo.svg' />
        </Button>
        <Separator />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={sidebarData.items} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={sidebarData.user} />
      </SidebarFooter>
    </Sidebar>
  );
};

export { AppSidebar };
