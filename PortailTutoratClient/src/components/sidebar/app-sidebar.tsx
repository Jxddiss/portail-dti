import * as React from 'react';
import { Contact, HelpCircle, Home, Settings2 } from 'lucide-react';

import { NavMain } from '@/components/sidebar/nav-main';
import { NavUser } from '@/components/sidebar/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import { sidebarData } from './app-sidebar.data';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible='icon' {...props}>
      <SidebarHeader>
        <Button variant={'ghost'} size={'icon'}>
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
      <SidebarRail />
    </Sidebar>
  );
}
