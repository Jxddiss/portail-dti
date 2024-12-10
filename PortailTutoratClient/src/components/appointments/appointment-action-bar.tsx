import { CheckCircle2, X } from 'lucide-react';
import { Button } from '../ui/button';
import { useTranslation } from 'react-i18next';
import { TAppointment } from '@/types/appointments.types';
import { usePatchAppointment } from '@/dao/hooks/use-appointments';
import { AppointmentStatus } from '@/enums/appointments';
import { cn } from '@/lib/utils';
import { FC } from 'react';
import { ConfirmDialog } from '../dialog/confirm-dialog';
import {
  useAppointmentPermissions,
  useAppointmentUser,
} from '@/hooks/use-appointments';
import { NavigateButton } from '../button/navigate-button';
import { absoluteRoutes } from '../router/routes.data';

type Props = TAppointment & {
  className?: string;
};

const AppointmentActionBar: FC<Props> = ({ className, ...appointment }) => {
  const patchAppointment = usePatchAppointment();
  const { asTutor } = useAppointmentUser(appointment);
  const {
    canJoinAppointment,
    canAcceptAppointment,
    canRefuseAppointment,
    canCancelAppointment,
  } = useAppointmentPermissions(appointment);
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
    <div className={cn('flex gap-2', className)}>
      {canJoinAppointment && (
        <NavigateButton
          size="sm"
          to={
            asTutor
              ? `${absoluteRoutes.tutorAppointments}/${appointment.id}?tab=chat`
              : `${absoluteRoutes.appointments}/${appointment.id}?tab=chat`
          }
        >
          {t('appointment.joinBtn')}
        </NavigateButton>
      )}
      {canAcceptAppointment && (
        <Button size="sm" onClick={() => onAccept(appointment)}>
          {t('button.accept')}
        </Button>
      )}
      {canCancelAppointment && (
        <ConfirmDialog onConfirm={() => onRefuse(appointment)}>
          <Button size="sm" variant={'destructive'}>
            {t('appointment.cancel')}
          </Button>
        </ConfirmDialog>
      )}
      {canRefuseAppointment && (
        <ConfirmDialog onConfirm={() => onRefuse(appointment)}>
          <Button size="sm" variant={'destructive'}>
            {t('button.refuse')}
          </Button>
        </ConfirmDialog>
      )}
    </div>
  );
};

export { AppointmentActionBar };
