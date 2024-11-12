import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '../sidebar/app-sidebar';
import { Main } from '../main/main';
import { FC, PropsWithChildren } from 'react';
import Cookies from 'js-cookie';
import { Toaster } from '../ui/toaster';

type Props = PropsWithChildren;

const Layout: FC<Props> = ({ children }) => {
  const state = Cookies.get('sidebar:state');
  const defaultOpen = state === 'true';

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <Main>{children}</Main>
      <Toaster />
    </SidebarProvider>
  );
};

export { Layout };
