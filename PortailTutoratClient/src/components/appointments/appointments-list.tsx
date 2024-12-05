import { FC } from 'react';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { TAppointmentFilterParams } from '@/types/appointments.types';
import { AppointmentPreview } from './appointment-preview';
import { AppointmentNoContent } from './appointment-no-content';

type Props = TAppointmentFilterParams;

const AppointmentsList: FC<Props> = ({ ...props }) => {
  const { data: appointments, isFetching } = useGetAppointments({
    ...props,
  });

  if (isFetching) return '';

  if (appointments.length == 0) {
    return <AppointmentNoContent />;
  }

  return (
    <div className='flex flex-grow flex-wrap gap-4'>
      {appointments.map((a) => (
        <AppointmentPreview key={a.id} {...a} />
      ))}
    </div>
  );
};

export { AppointmentsList };
