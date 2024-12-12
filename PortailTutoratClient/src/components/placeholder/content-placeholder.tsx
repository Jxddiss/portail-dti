import { CircleAlert, LucideIcon } from 'lucide-react';
import { Typography } from '../typography/typography';
import { useTranslation } from 'react-i18next';
import { FC, PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';

type Props = PropsWithChildren & {
  label?: string;
  icon?: LucideIcon;
  className?: string;
};

const ContentPlaceholder: FC<Props> = ({
  icon: Icon = CircleAlert,
  label,
  className,
  children,
}) => {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        'w-full h-80 p-4 bg-accent flex flex-col gap-4 justify-center items-center rounded-lg',
        className
      )}
    >
      <Icon size={80} strokeWidth={1} />
      {children ?? (
        <Typography variant="title">{label ?? t('noContentLabel')}</Typography>
      )}
    </div>
  );
};

export { ContentPlaceholder };
