import { cn } from '@/lib/utils';
import { TAppointment } from '@/types/appointments.types';
import { FC } from 'react';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Typography } from '../typography/typography';
import { Separator } from '../ui/separator';
import { useLocale } from '@/hooks/use-locale';
import { addMinutes, format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/button';
import { Info } from 'lucide-react';
import { AppointmentStatus } from '@/enums/appointments';
import { NavigateButton } from '../button/navigate-button';
import { absoluteRoutes } from '../router/routes.data';
import { usePatchAppointment } from '@/dao/hooks/use-appointments';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTrigger,
  AlertDialogCancel,
} from '../ui/alert-dialog';
import { ConfirmDialog } from '../dialog/confirm-dialog';

type Props = TAppointment & {
  className?: string;
  asTutor?: boolean;
};

const AppointmentPreview: FC<Props> = ({
  id,
  datetime,
  duration,
  tutor,
  tutored,
  subject,
  asTutor,
  status,
  className,
  ...props
}) => {
  const locale = useLocale();
  const { t } = useTranslation();
  const user = asTutor ? tutored : tutor;

  const patchAppointment = usePatchAppointment();

  const canCancelAppointment = () => {
    return (
      status != AppointmentStatus.Refused &&
      new Date(datetime).getTime() > new Date().getTime()
    );
  };

  const handleCancelAppointment = () => {
    patchAppointment.mutate({
      id: id!,
      patchParams: { status: AppointmentStatus.Refused },
    });
  };

  return (
    <div
      className={cn(
        'border rounded-lg max-w-96 w-full p-4 space-y-4',
        className
      )}
      {...props}
    >
      <div className='flex justify-between items-center'>
        <div>
          <Typography size='large' className='font-semibold'>
            {format(datetime, 'h:mm - ', { locale: locale })}
            {format(addMinutes(datetime, duration), 'h:mm a', {
              locale: locale,
            })}
          </Typography>
          <Typography variant='muted' size='small'>
            {format(datetime, 'PPP', { locale: locale })}
          </Typography>
        </div>
        <Avatar className='w-16 h-16'>
          <AvatarImage src={user.avatar}></AvatarImage>
        </Avatar>
      </div>
      <Separator />
      <div>
        <Typography variant='muted' size='xsmall'>
          {asTutor ? t('appointment.tutored') : t('appointment.tutor')}
        </Typography>
        <Typography>
          {user.prénom} {user.nom}
        </Typography>
      </div>
      <div>
        <Typography variant='muted' size='xsmall'>
          {t('timesheet.table.subject')}
        </Typography>
        <Typography>{subject}</Typography>
      </div>
      <Separator />
      <div className='flex gap-2 justify-between'>
        <NavigateButton to={`${absoluteRoutes.appointments}/${id}`}>
          <Info />
          {t('appointment.details')}
        </NavigateButton>
        {canCancelAppointment() && (
          <ConfirmDialog
            onConfirm={handleCancelAppointment}
            description={t('appointment.delete.confirmDescription')}
          />
        )}
      </div>
    </div>
  );
};

export { AppointmentPreview };
