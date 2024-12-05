import { Calendar } from 'lucide-react';
import { Typography } from '../typography/typography';
import { useTranslation } from 'react-i18next';
import { FC } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  className?: string;
};

const AppointmentNoContent: FC<Props> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        'w-full h-80 p-4 bg-accent flex flex-col gap-4 justify-center items-center rounded-lg',
        className
      )}
    >
      <Calendar size={80} strokeWidth={1} />
      <Typography variant='title'>{t('appointments.noContent')}</Typography>
    </div>
  );
};

export { AppointmentNoContent };
