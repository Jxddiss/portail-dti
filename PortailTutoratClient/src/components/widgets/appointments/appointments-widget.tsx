import { ComponentProps, FC } from 'react';
import { Calendar } from '../../ui/calendar';
import { Widget } from '../widget';
import { Typography } from '../../typography/typography';
import { useTranslation } from 'react-i18next';
import { Button } from '../../ui/button';
import { ChevronRight, Plus } from 'lucide-react';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { HorizontalCard } from '@/components/cards/horizontal-card';
import { generateFakeAppointments } from '@/data/fake-appointments';

const appointments = generateFakeAppointments(0, new Date());

type Props = ComponentProps<typeof Widget> & {
  showVertical?: boolean;
};

const AppointmentsWidget: FC<Props> = ({
  className,
  showVertical = false,
  ...props
}) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant='box'
      className={cn('flex flex-col gap-4 @container', className)}
      {...props}
    >
      <div className='flex justify-between flex-wrap gap-2'>
        <Typography tag='h3' variant='title'>
          {t('appointmentsWidget.title', {
            count: appointments.length,
          })}
        </Typography>
        <Button className='@sm:w-fit w-full'>
          <Plus />
          {t('appointmentsWidget.button')}
        </Button>
      </div>

      <div
        className={cn(
          'flex-col flex gap-4 @2xl:gap-8 items-center justify-center h-full @2xl:flex-row'
        )}
      >
        <Calendar className='@2xl:h-80' />
        <List
          className={cn('min-h-0 h-full max-h-64 @2xl:h-0 @2xl:min-h-full')}
        >
          {appointments.map((a, i) => (
            <HorizontalCard
              key={i}
              avatar={a.user.avatar}
              nameLabel={a.user.fullname}
              nameSubLabel={t('appointmentsWidget.date', { date: a.datetime })}
              courseLabel={a.course}
              courseSubLabel={format(a.datetime, "HH'h'mm")}
              icon={ChevronRight}
            />
          ))}
        </List>
      </div>
    </Widget>
  );
};

export { AppointmentsWidget };
