import { cn } from '@/lib/utils';
import { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren & {
  className?: string;
};

const GridLayout: FC<Props> = ({ children, className }) => {
  return (
    <div className='flex flex-col h-full'>
      <section
        className={cn(
          'grid gap-4 grid-flow-row px-4 pb-4 h-full auto-rows-auto',
          className
        )}
      >
        {children}
      </section>
    </div>
  );
};

export { GridLayout };
