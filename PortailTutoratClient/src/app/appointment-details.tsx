import { AppointmentDetails } from '@/components/appointments/appointment-details';
import { useGetAppointmentById } from '@/dao/hooks/use-appointments';
import { SocketProvider } from '@/providers/socket-provider';
import { useParams } from 'react-router-dom';

const AppointmentDetailsPage = () => {
  const { id } = useParams();

  const { data: appointment } = useGetAppointmentById(id ?? '-1');

  if (!appointment) return '';

  return (
    <SocketProvider>
      <AppointmentDetails {...appointment} />
    </SocketProvider>
  );
};

export default AppointmentDetailsPage;
