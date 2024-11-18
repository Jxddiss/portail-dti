import { useData } from '@/providers/data-provider';
import { TAppointment } from '@/types/appointments.types';
import { useEffect, useState } from 'react';

type TAppointmentDates = {
  start: Date;
  end: Date;
};

const useGetAppointmentsFromDates = (dates: TAppointmentDates) => {
  const { appointmentService } = useData();
  const [appointments, setAppointments] = useState<TAppointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAppointments = async (dates: TAppointmentDates) => {
    setIsLoading(true);
    const { success, data, errors } =
      await appointmentService.getAppointmentsFromDates(dates.start, dates.end);

    success ? setAppointments(data!) : console.log(errors);

    setIsLoading(false);
  };

  useEffect(() => {
    fetchAppointments(dates);
  }, [dates.start.toString(), dates.end.toString()]);

  return { appointments, isLoading };
};

export { useGetAppointmentsFromDates };
