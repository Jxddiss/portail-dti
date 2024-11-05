import { Appointments } from '@/components/appointments/appointments';
import { GridLayout } from '@/components/grid/grid-layout';
import { Page } from '@/components/page/page';
import { Typography } from '@/components/ui/typography';
import { useTranslation } from 'react-i18next';

const user = {
  firstname: 'Ali',
};

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <Page>
      <Typography tag='h3' className='px-4 pb-4'>
        {t('welcome', { name: user.firstname })}
      </Typography>
      <GridLayout>
        <Appointments colSpan={6} />
      </GridLayout>
    </Page>
  );
};

export default HomePage;
