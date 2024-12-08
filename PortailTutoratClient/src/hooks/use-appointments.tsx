import { useAuthentication } from '@/components/auth/use-authentication';
import { TAppointment } from '@/types/appointments.types';
import { addMinutes, format } from 'date-fns';
import { useLocale } from './use-locale';
import { AppointmentStatus } from '@/enums/appointments';

const useAppointmentUser = ({
  tutor,
  tutored,
}: Pick<TAppointment, 'tutor' | 'tutored'>) => {
  const { user: loggedInUser } = useAuthentication();
  const asTutor = tutor.id === loggedInUser?.id;

  const user = asTutor ? tutored : tutor;

  return { asTutor, user };
};

const useAppointmentDatetimeFormatting = (datetime: Date, duration: number) => {
  const locale = useLocale();

  const startTime = format(datetime, "h':'mm", { locale: locale });
  const endTime = format(addMinutes(datetime, duration), "h':'mm a", {
    locale: locale,
  });
  const date = format(datetime, 'PPP', { locale });

  const timeRange = startTime + ' - ' + endTime;

  return { startTime, endTime, timeRange, date };
};

const useAppointmentActionBar = (appointment: TAppointment) => {
  const { asTutor } = useAppointmentUser(appointment);

  const canCancelAppointment = () => {
    if (appointment.status != AppointmentStatus.Refused) {
      return true;
    }
  };
};

export { useAppointmentUser, useAppointmentDatetimeFormatting };
