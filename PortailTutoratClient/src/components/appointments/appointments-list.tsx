import { FC } from 'react';
import { useGetAppointments } from '@/dao/hooks/use-appointments';
import { TAppointmentFilterParams } from '@/types/appointments.types';
import { AppointmentPreview } from './appointment-preview';
import { ContentPlaceholder } from '../placeholder/content-placeholder';
import { useTranslation } from 'react-i18next';
import { Calendar } from 'lucide-react';

type Props = TAppointmentFilterParams;

const AppointmentsList: FC<Props> = ({ ...props }) => {
  const { data: appointments, isFetching } = useGetAppointments({
    ...props,
  });

  const { t } = useTranslation();

  if (isFetching) return '';

  if (appointments.length == 0) {
    return (
      <ContentPlaceholder label={t('appointments.noContent')} icon={Calendar} />
    );
  }

  return (
    <div className="flex flex-grow flex-wrap gap-4">
      {appointments.map((a) => (
        <AppointmentPreview key={a.id} {...a} />
      ))}
    </div>
  );
};

export { AppointmentsList };
