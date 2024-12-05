import { ComponentProps, FC, useState } from 'react';
import { Calendar } from '../../ui/calendar';
import { Widget } from '../widget';
import { Typography } from '../../typography/typography';
import { useTranslation } from 'react-i18next';
import { Button } from '../../ui/button';
import { ChevronRight, Plus } from 'lucide-react';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { endOfDay, format, startOfDay } from 'date-fns';
import { HorizontalCard } from '@/components/cards/horizontal-card';
import { Link } from 'react-router-dom';
import { absoluteRoutes } from '@/components/router/routes.data';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';
import { AppointmentNoContent } from '@/components/appointments/appointment-no-content';
import { NavigateButton } from '@/components/button/navigate-button';

type Props = ComponentProps<typeof Widget> & {
  showVertical?: boolean;
  defaultDate?: Date;
  asTutor?: boolean;
  detailsUrl: string;
  onDateChanged?: (date: Date) => void;
};

const AppointmentsWidget: FC<Props> = ({
  className,
  showVertical = false,
  defaultDate,
  asTutor = false,
  detailsUrl,
  onDateChanged,
  ...props
}) => {
  const [date, setDate] = useState<Date>(defaultDate ?? new Date());
  const { data: appointments } = useGetAppointments({
    startDate: startOfDay(date),
    endDate: endOfDay(date),
    asTutor,
    status: AppointmentStatus.Accepted,
  });
  const { t } = useTranslation();

  const handleSelectedDate = (date: Date | undefined) => {
    if (!date) return;

    setDate(date);
    onDateChanged?.(date);
  };

  return (
    <Widget
      variant='box'
      className={cn('flex flex-col gap-4 @container', className)}
      {...props}
    >
      <div className='flex justify-between flex-wrap gap-2'>
        <Typography tag='h3' variant='title'>
          {t('appointmentsWidget.title', {
            count: appointments?.length,
          })}
        </Typography>
        {!asTutor && (
          <NavigateButton
            to={absoluteRoutes.appointmentsCreation}
            className='@sm:w-fit w-full'
          >
            <Plus />
            {t('appointmentsWidget.button')}
          </NavigateButton>
        )}
      </div>

      <div
        className={cn(
          'flex-col flex gap-4  items-center justify-center h-full',
          !showVertical && '@2xl:gap-8 @2xl:flex-row'
        )}
      >
        <Calendar
          className={cn(!showVertical && '@2xl:max-h-[19.5rem]')}
          mode='single'
          selected={date}
          onSelect={handleSelectedDate}
        />
        {appointments.length > 0 ? (
          <List
            className={cn(
              'min-h-0 h-full max-h-64 ',
              !showVertical && '@2xl:h-0 @2xl:min-h-full'
            )}
          >
            {appointments?.map((a, i) => {
              const withUser = asTutor ? a.tutored : a.tutor;

              return (
                <Link key={i} to={`${detailsUrl}/${a.id}`}>
                  <HorizontalCard
                    avatar={withUser.avatar}
                    nameLabel={`${withUser.prénom} ${withUser.nom}`}
                    nameSubLabel={t('appointmentsWidget.date', {
                      date: new Date(a.datetime),
                    })}
                    courseLabel={a.subject}
                    courseSubLabel={format(a.datetime, "HH'h'mm")}
                    icon={ChevronRight}
                  />
                </Link>
              );
            })}
          </List>
        ) : (
          <AppointmentNoContent
            className={cn(!showVertical && '@2xl:h-0 @2xl:min-h-full')}
          />
        )}
      </div>
    </Widget>
  );
};

export { AppointmentsWidget };
