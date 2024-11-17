import { AppointmentCarousel } from '@/components/widgets/appointments/appointment-carousel';
import { useData } from '@/providers/data-provider';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const AppointmentsPage = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const { appointmentService } = useData();
  const { id } = useParams();

  const getExistingAppointment = async () => {
    if (!id) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const { data } = await appointmentService.getAppointment(id);

    if (data) {
      setDate(data.datetime);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    getExistingAppointment();
  }, []);

  if (isLoading) return '';

  return (
    <AppointmentCarousel
      onDateChanged={setDate}
      date={date}
      defaultSelected={id}
      variant='rounded'
      className='md:border border-chart-1/10 max-w-3xl'
    />
  );
};

export default AppointmentsPage;
