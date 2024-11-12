import { cn } from '@/lib/utils';
import { FC, PropsWithChildren } from 'react';

const widgetVariantsStyles = {
  default: '',
  box: ' border-y md:rounded-2xl md:shadow-[0_0_15px_5px_hsla(var(--foreground)/0.1)]',
  rounded: 'md:rounded-2xl',
};

const widgetWidthSizesStyles = {
  xsmall: 'col-span-1 sm:col-span-1 lg:col-span-2',
  small: 'col-span-full lg:col-span-2 xl:col-span-2 2xl:col-span-3',
  medium: 'col-span-full lg:col-span-6 2xl:col-span-5',
  large: 'col-span-full 2xl:col-span-6',
  xlarge: 'col-span-full 2xl:col-span-7',
  full: 'col-span-full',
};

type TWidgetVariant = keyof typeof widgetVariantsStyles;
type TWidgetSize = keyof typeof widgetWidthSizesStyles;

type Props = PropsWithChildren & {
  variant?: TWidgetVariant;
  widthSize?: TWidgetSize;
  className?: string;
};

const Widget: FC<Props> = ({
  children,
  variant = 'default',
  widthSize = 'small',
  className,
}) => {
  return (
    <div
      className={cn(
        widgetVariantsStyles[variant],
        widgetWidthSizesStyles[widthSize],
        'p-4 py-8 md:p-8',
        className
      )}
    >
      {children}
    </div>
  );
};

export { Widget };
