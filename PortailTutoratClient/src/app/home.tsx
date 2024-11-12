import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';
import { GridLayout } from '@/components/grid/grid-layout';
import { TutorsWidget } from '@/components/widgets/tutors/tutors-widget';
import { Typography } from '@/components/typography/typography';
import { useTranslation } from 'react-i18next';
import { TutorialWidget } from '@/components/widgets/tutorial/tutorial-widget';
import { ResourcesWidget } from '@/components/widgets/resources/resources-widget';
import { useAuthentication } from '@/components/auth/use-authentication';

const HomePage = () => {
  const { t } = useTranslation();
  const { user } = useAuthentication();

  return (
    <>
      <Typography
        tag='h2'
        variant='title'
        size='xlarge'
        className='p-4 md:p-0 md:pb-4'
      >
        {t('home.welcome', { name: user?.firstname })}
      </Typography>
      <GridLayout>
        <AppointmentsWidget widthSize='xlarge' />
        <TutorsWidget widthSize='medium' />
        <TutorialWidget widthSize='medium' />
        <ResourcesWidget widthSize='xlarge' />
      </GridLayout>
    </>
  );
};

export default HomePage;
