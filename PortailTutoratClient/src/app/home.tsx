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
      <GridLayout>
        <AppointmentsWidget widthSize='large' />
        <TutorsWidget widthSize='medium' />
        <TutorialWidget widthSize='medium' />
        <ResourcesWidget widthSize='large' />
      </GridLayout>
    </Page>
  );
};

export default HomePage;
