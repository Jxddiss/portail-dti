import { FC } from 'react';
import { SidebarTrigger } from '../ui/sidebar';
import { Separator } from '../ui/separator';
import { MainBreadcrumbs } from './breadcrumbs';
import { cn } from '@/lib/utils';

type Props = {
  className?: string;
};

const MainHeader: FC<Props> = ({ className }) => {
  return (
    <header
      className={cn(
        'flex h-16 shrink-0 items-center gap-2 sticky top-0 left-0 w-full z-50 backdrop-blur-sm border-b rounded-t-xl',
        className
      )}
    >
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <MainBreadcrumbs />
      </div>
    </header>
  );
};

export { MainHeader };
