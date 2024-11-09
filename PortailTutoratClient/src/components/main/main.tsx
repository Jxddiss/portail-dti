import { FC, PropsWithChildren } from 'react';
import { SidebarInset } from '../ui/sidebar';
import { MainHeader } from './main-header';
import { MainContent } from './main-content';

type Props = PropsWithChildren;

const Main: FC<Props> = ({ children }) => {
  return (
    <SidebarInset>
      <MainHeader />
      <MainContent>{children}</MainContent>
    </SidebarInset>
  );
};

export { Main };
