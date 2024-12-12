import { FC, useEffect, useState } from 'react';
import { Typography } from '../typography/typography';
import { X } from 'lucide-react';
import { NavigateButton } from '../button/navigate-button';
import { absoluteRoutes } from '../router/routes.data';
import { useGetActiveAppointment } from '@/dao/hooks/use-appointments';
import { TAppointment } from '@/types/appointments.types';
import { useAppointmentUser } from '@/hooks/use-appointments';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';

type Props = {};

const AppointmentBanner: FC<Props> = () => {
  const [activeAppointment, setActiveAppointment] =
    useState<TAppointment | null>();
  const [isDisplayed, setIsDisplayed] = useState(false);
  const queryClient = useQueryClient();

  const { t } = useTranslation();

  const location = useLocation();

  const appointmentUser = activeAppointment
    ? useAppointmentUser(activeAppointment)
    : null;

  const userFullName = `${appointmentUser?.user.prénom} ${appointmentUser?.user.nom}`;
  const navigationLink = appointmentUser?.asTutor
    ? `${absoluteRoutes.tutorAppointments}/${activeAppointment?.id}`
    : `${absoluteRoutes.appointments}/${activeAppointment?.id}`;

  const isAlreadyInAppointment = navigationLink == location.pathname;

  const { data } = useGetActiveAppointment();

  useEffect(() => {
    console.log(data);
    if (data?.id == activeAppointment?.id) return;

    console.log('Changing appointment to', data);
    queryClient.invalidateQueries({ queryKey: ['appointments'] });
    queryClient.invalidateQueries({ queryKey: ['appointment', data?.id] });

    setActiveAppointment(data);
  }, [data]);

  useEffect(() => {
    setIsDisplayed(activeAppointment != null);
  }, [activeAppointment]);

  return (
    isDisplayed &&
    !isAlreadyInAppointment && (
      <div className="w-full text-center fixed rounded-b-lg top-0 left-0 z-50 bg-chart-1">
        <div className="w-full relative h-full flex justify-center items-center gap-2 px-5">
          <Typography size="small">
            {t('appointmentBanner.startingSoon', {
              fullname: userFullName,
            })}
          </Typography>
          <NavigateButton
            to={`${navigationLink}?tab=chat`}
            variant={'link'}
            size={'xsm'}
          >
            {t('appointmentBanner.joinBtn')}
          </NavigateButton>
          <button
            className="absolute right-2 top-0 bottom-0 flex items-center"
            onClick={() => setIsDisplayed(false)}
          >
            <X size={15} />
          </button>
        </div>
      </div>
    )
  );
};

export { AppointmentBanner };
