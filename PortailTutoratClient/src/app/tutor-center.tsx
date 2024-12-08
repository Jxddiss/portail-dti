import { Typography } from '@/components/typography/typography';
import { useTranslation } from 'react-i18next';
import { useAuthentication } from '@/components/auth/use-authentication';
import { GridLayout } from '@/components/grid/grid-layout';
import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';
import { RequestsWidget } from '@/components/widgets/requests/requests-widget';
import { ResourcesWidget } from '@/components/widgets/resources/resources-widget';
import { StatsWidget } from '@/components/widgets/stats/stats-widget';
import { absoluteRoutes } from '@/components/router/routes.data';

const TutorCenterPage = () => {
  const { t } = useTranslation();
  const { user } = useAuthentication();

  return (
    <div className='flex flex-col h-full'>
      <Typography
        tag='h2'
        variant='title'
        size='xlarge'
        className='p-4 md:p-0 md:pb-4'
      >
        {t('sidebar.tutor_center', { name: user?.prénom })}
      </Typography>
      <GridLayout>
        <AppointmentsWidget
          widthSize='xlarge'
          asTutor
          detailsUrl={absoluteRoutes.tutorAppointments}
        />
        <RequestsWidget widthSize='medium' />
        <StatsWidget widthSize='medium' />
        <ResourcesWidget widthSize='xlarge' />
      </GridLayout>
    </div>
  );
};

export default TutorCenterPage;
