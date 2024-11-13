import { cn } from '@/lib/utils';
import { FC, PropsWithChildren } from 'react';

const GridLayoutVariantsStyles = {
  bentoBox: 'grid-cols-12',
  singleElement: 'grid-cols-1',
};

type TVariants = keyof typeof GridLayoutVariantsStyles;

type Props = PropsWithChildren & {
  variant?: TVariants;
  className?: string;
};

const GridLayout: FC<Props> = ({
  children,
  variant = 'bentoBox',
  className,
}) => {
  return (
    <div className='flex flex-col h-full'>
      <section
        className={cn(
          'grid md:gap-8 grid-flow-row h-full auto-rows-auto',
          GridLayoutVariantsStyles[variant],
          className
        )}
      >
        {children}
      </section>
    </div>
  );
};

export { GridLayout };
