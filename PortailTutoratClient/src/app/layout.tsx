import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '../components/sidebar/app-sidebar';
import { Main } from '../components/main/main';
import { FC, PropsWithChildren } from 'react';
import Cookies from 'js-cookie';

type Props = PropsWithChildren;

const Layout: FC<Props> = ({ children }) => {
  const state = Cookies.get('sidebar:state');
  const defaultOpen = state === 'true';

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <Main>{children}</Main>
    </SidebarProvider>
  );
};

export { Layout };
