import { FC, PropsWithChildren } from 'react';
import { SidebarInset } from '../ui/sidebar';
import { MainHeader } from './main-header';

type Props = PropsWithChildren;

const Main: FC<Props> = ({ children }) => {
  return (
    <SidebarInset>
      <MainHeader />
      {children}
    </SidebarInset>
  );
};

export { Main };
