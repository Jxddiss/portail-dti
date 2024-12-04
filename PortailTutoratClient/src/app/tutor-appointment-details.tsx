import { AppointmentCarousel } from '@/components/appointments/appointment-carousel';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const TutorAppointmentDetailsPage = () => {
  const [date, setDate] = useState<Date>(new Date());
  const { id } = useParams();

  const { data: appointment, isPending } = useGetAppointmentById(id ?? '-1');

  useEffect(() => {
    if (appointment) setDate(appointment?.datetime);
  }, [appointment]);

  if (isPending) return '';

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

export default TutorAppointmentDetailsPage;
