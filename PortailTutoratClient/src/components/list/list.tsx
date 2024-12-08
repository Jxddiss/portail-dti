import { FC, PropsWithChildren } from 'react';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';

type Props = PropsWithChildren & {
  className?: string;
};

const List: FC<Props> = ({ children, className }) => {
  return (
    <ScrollArea className={cn('flex flex-grow px-3 mx-[-0.75rem]', className)}>
      <div className="flex-col gap-2 flex">{children}</div>
    </ScrollArea>
  );
};

export { List };
