import { AppointmentDetails } from '@/components/appointments/appointment-details';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { useParams } from 'react-router-dom';

const AppointmentDetailsPage = () => {
  const { id } = useParams();

  const { data: appointment } = useGetAppointmentById(id ?? '-1');

  if (!appointment) return '';

  return <AppointmentDetails {...appointment} />;
};

export default AppointmentDetailsPage;
