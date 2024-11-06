import { AppointmentsWidget } from '@/components/widgets/appointments/appointments-widget';
import { GridLayout } from '@/components/grid/grid-layout';
import { Page } from '@/components/page/page';
import { TutorsWidget } from '@/components/widgets/tutors/tutors-widget';
import { Typography } from '@/components/typography/typography';
import { useTranslation } from 'react-i18next';
import { TutorialWidget } from '@/components/widgets/tutorial/tutorial-widget';
import { ResourcesWidget } from '@/components/widgets/resources/resources-widget';

const user = {
  firstname: 'Ali',
};

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <Page>
      <Typography tag='h2' variant='title' size='xlarge' className='px-4 pb-4'>
        {t('home.welcome', { name: user.firstname })}
      </Typography>
      <GridLayout className='sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-9'>
        <AppointmentsWidget className='col-span-2 md:col-span-4 lg:col-span-4 xl:col-span-6 2xl:col-span-5' />
        <TutorsWidget className='col-span-2 md:col-span-4 lg:col-span-2 xl:col-span-3 2xl:col-span-4' />
        <TutorialWidget className='col-span-2 md:col-span-4 lg:col-span-2 xl:col-span-3 2xl:col-span-4' />
        <ResourcesWidget className='col-span-2 md:col-span-4 lg:col-span-4 xl:col-span-6 2xl:col-span-5' />
      </GridLayout>
    </Page>
  );
};

export default HomePage;
