import { cn } from '@/lib/utils';
import { TAppointment } from '@/types/appointments.types';
import { FC } from 'react';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Typography } from '../typography/typography';
import { Separator } from '../ui/separator';
import { useLocale } from '@/hooks/use-locale';
import { addMinutes, format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { Info } from 'lucide-react';
import { NavigateButton } from '../button/navigate-button';
import { absoluteRoutes } from '../router/routes.data';
import {
  useAppointmentPermissions,
  useAppointmentUser,
} from '@/hooks/use-appointments';
import { AppointmentActionBar } from './appointment-action-bar';

type Props = TAppointment & {
  className?: string;
};

const AppointmentPreview: FC<Props> = ({
  id,
  datetime,
  duration,
  tutor,
  tutored,
  subject,
  status,
  className,
  ...props
}) => {
  const locale = useLocale();
  const { t } = useTranslation();

  const { user, asTutor } = useAppointmentUser({ tutor, tutored });
  const { canJoinAppointment } = useAppointmentPermissions({
    ...{ datetime, duration, tutor, tutored, status },
  });

  return (
    <div
      className={cn(
        'border rounded-lg max-w-96 w-full p-4 space-y-4',
        canJoinAppointment &&
          ' border-chart-2 shadow-chart-2/20 shadow-lg transition-all',
        className
      )}
      {...props}
    >
      <div className="flex justify-between items-center">
        <div>
          <Typography size="large" className="font-semibold">
            {format(datetime, 'h:mm - ', { locale: locale })}
            {format(addMinutes(datetime, duration), 'h:mm a', {
              locale: locale,
            })}
          </Typography>
          <Typography variant="muted" size="small">
            {format(datetime, 'PPP', { locale: locale })}
          </Typography>
        </div>
        <Avatar className="w-16 h-16">
          <AvatarImage src={user.avatar}></AvatarImage>
        </Avatar>
      </div>
      <Separator />
      <div>
        <Typography variant="muted" size="xsmall">
          {asTutor ? t('appointment.tutored') : t('appointment.tutor')}
        </Typography>
        <Typography>
          {user.prénom} {user.nom}
        </Typography>
      </div>
      <div>
        <Typography variant="muted" size="xsmall">
          {t('timesheet.table.subject')}
        </Typography>
        <Typography>{subject}</Typography>
      </div>
      <Separator />
      <div className="flex gap-2 justify-between">
        <NavigateButton
          size={'sm'}
          to={`${
            asTutor
              ? absoluteRoutes.tutorAppointments
              : absoluteRoutes.appointments
          }/${id}`}
        >
          <Info />
          {t('appointment.details')}
        </NavigateButton>
        <AppointmentActionBar
          {...{ id, datetime, duration, tutor, tutored, subject, status }}
        />
      </div>
    </div>
  );
};

export { AppointmentPreview };
