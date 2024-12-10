import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';
import { CalendarPlus, Info } from 'lucide-react';
import { AppointmentHorizontalCard } from '@/components/appointments/appointment-horizontal-card';
import { absoluteRoutes } from '@/components/router/routes.data';
import { NavigateButton } from '@/components/button/navigate-button';
import { AppointmentActionBar } from '@/components/appointments/appointment-action-bar';
import { ContentPlaceholder } from '@/components/placeholder/content-placeholder';

type Props = ComponentProps<typeof Widget>;

const RequestsWidget: FC<Props> = ({ className, ...props }) => {
  const { data: appointments } = useGetAppointments({
    startDate: new Date(),
    status: AppointmentStatus.Pending,
    asTutor: true,
  });

  const { t } = useTranslation();

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className="flex items-center gap-8">
        <Typography tag="h3" variant="title">
          {t('requestsWidget.title', { count: appointments.length })}
        </Typography>
      </div>

      {appointments.length > 0 ? (
        <List className="h-52">
          {appointments.map((a, i) => (
            <AppointmentHorizontalCard key={i} {...a}>
              <NavigateButton
                size="sm"
                variant={'navigation'}
                to={`${absoluteRoutes.tutorAppointments}/${a.id}`}
              >
                <Info />
              </NavigateButton>
              <AppointmentActionBar {...a} />
            </AppointmentHorizontalCard>
          ))}
        </List>
      ) : (
        <ContentPlaceholder
          label={t('requestsWidget.noContent')}
          icon={CalendarPlus}
        />
      )}
    </Widget>
  );
};

export { RequestsWidget };
