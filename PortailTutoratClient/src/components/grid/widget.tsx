import { cn } from '@/lib/utils';
import { FC, PropsWithChildren } from 'react';

const widgetVariantsStyles = {
  default: '',
  box: 'rounded-2xl shadow-[0_0_15px_5px_hsla(var(--foreground)/0.1)]',
  rounded: 'rounded-2xl',
};

type TWidgetVariant = keyof typeof widgetVariantsStyles;

type Props = PropsWithChildren & {
  variant?: TWidgetVariant;
  className?: string;
};

const Widget: FC<Props> = ({ children, variant = 'default', className }) => {
  return (
    <div className={cn(widgetVariantsStyles[variant], className)}>
      {children}
    </div>
  );
};

export { Widget };
