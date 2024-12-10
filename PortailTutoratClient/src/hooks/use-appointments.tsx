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

const useAppointmentPermissions = ({
  datetime,
  duration,
  tutor,
  tutored,
  status,
}: Pick<
  TAppointment,
  'datetime' | 'duration' | 'tutor' | 'tutored' | 'status'
>) => {
  const { asTutor } = useAppointmentUser({ tutor, tutored });

  const currentDate = new Date();

  const isBeforeAppointmentStartTime = (minusMinutes: number = 0) => {
    return isBefore(currentDate, subMinutes(datetime, minusMinutes));
  };

  const isBeforeAppointmentEndTime = (minusMinutes: number = 0) => {
    return isBefore(
      currentDate,
      subMinutes(addMinutes(datetime, duration), minusMinutes)
    );
  };

  const isAfterAppointmentStartTime = (plusMinutes: number = 0) => {
    return isAfter(currentDate, addMinutes(datetime, plusMinutes));
  };

  const isAfterAppointmentEndTime = (plusMinutes: number = 0) => {
    return isAfter(
      currentDate,
      addMinutes(addMinutes(datetime, duration), plusMinutes)
    );
  };

  const canCancelAppointment =
    ((status == AppointmentStatus.Pending && !asTutor) ||
      status == AppointmentStatus.Accepted) &&
    isBeforeAppointmentStartTime();

  const canRefuseAppointment =
    status == AppointmentStatus.Pending &&
    isBeforeAppointmentStartTime() &&
    asTutor;

  const canAcceptAppointment =
    status == AppointmentStatus.Pending &&
    isBeforeAppointmentStartTime() &&
    asTutor;

  const canJoinAppointment =
    status == AppointmentStatus.Accepted &&
    isAfterAppointmentStartTime() &&
    isBeforeAppointmentEndTime();

  const canAccessConversation =
    status == AppointmentStatus.Accepted && isAfterAppointmentStartTime();

  return {
    canCancelAppointment,
    canAcceptAppointment,
    canRefuseAppointment,
    canJoinAppointment,
    canAccessConversation,
  };
};

export {
  useAppointmentUser,
  useAppointmentDatetimeFormatting,
  useAppointmentPermissions,
};
