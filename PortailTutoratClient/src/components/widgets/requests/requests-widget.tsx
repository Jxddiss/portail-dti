import { ComponentProps, FC } from 'react';
import { Widget } from '../widget';
import { useTranslation } from 'react-i18next';
import { Typography } from '../../typography/typography';
import { List } from '../../list/list';
import { cn } from '@/lib/utils';
import {
  useGetAppointments,
  usePatchAppointment,
} from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Info, X } from 'lucide-react';
import { TAppointment } from '@/types/appointments.types';
import { AppointmentHorizontalCard } from '@/components/appointments/appointment-horizontal-card';
import { ConfirmDialog } from '@/components/dialog/confirm-dialog';
import { Link } from 'react-router-dom';
import { absoluteRoutes } from '@/components/router/routes.data';
import { NavigateButton } from '@/components/button/navigate-button';

type Props = ComponentProps<typeof Widget>;

const RequestsWidget: FC<Props> = ({ className, ...props }) => {
  const { data: appointments } = useGetAppointments({
    status: AppointmentStatus.Pending,
    asTutor: true,
  });

  const patchAppointment = usePatchAppointment();

  const { t } = useTranslation();

  const onAccept = (appointment: TAppointment) => {
    patchAppointment.mutate({
      id: appointment.id!,
      patchParams: { status: AppointmentStatus.Accepted },
    });
  };

  const onRefuse = (appointment: TAppointment) => {
    patchAppointment.mutate({
      id: appointment.id!,
      patchParams: { status: AppointmentStatus.Refused },
    });
  };

  return (
    <Widget className={cn('flex flex-col gap-4', className)} {...props}>
      <div className="flex items-center gap-8">
        <Typography tag="h3" variant="title">
          {t('requestsWidget.title', { count: appointments.length })}
        </Typography>
      </div>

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
            <Button size="sm" onClick={() => onAccept(a)}>
              <CheckCircle2 />
              {t('button.accept')}
            </Button>
            <ConfirmDialog onConfirm={() => onRefuse(a)}>
              <Button size="sm" variant={'destructive'}>
                <X />
                {t('button.refuse')}
              </Button>
            </ConfirmDialog>
          </AppointmentHorizontalCard>
        ))}
      </List>
    </Widget>
  );
};

export { RequestsWidget };
