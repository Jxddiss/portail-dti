import { useAuthentication } from '@/components/auth/use-authentication';
import { TAppointment } from '@/types/appointments.types';
import { addMinutes, format, isAfter, isBefore, subMinutes } from 'date-fns';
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

const useAppointmentActions = (
  appointment: Pick<
    TAppointment,
    'datetime' | 'duration' | 'tutor' | 'tutored' | 'status'
  >
) => {
  const { asTutor } = useAppointmentUser(appointment);

  const isBeforeAppointmentTime = (minusMinutes: number = 0) => {
    return isBefore(subMinutes(new Date(), minusMinutes), appointment.datetime);
  };

  const isAfterNow = (plusMinutes: number = 0) => {
    isAfter(appointment.datetime, addMinutes(new Date(), plusMinutes));
  };

  const canCancelAppointment =
    appointment.status != AppointmentStatus.Refused &&
    isBeforeAppointmentTime();

  return { canCancelAppointment };
};

export {
  useAppointmentUser,
  useAppointmentDatetimeFormatting,
  useAppointmentActions,
};
