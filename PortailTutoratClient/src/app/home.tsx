import { Appointments } from '@/components/appointments/appointments';
import { GridLayout } from '@/components/grid/grid-layout';
import { Page } from '@/components/page/page';
import { Typography } from '@/components/ui/typography';
import { useTranslation } from 'react-i18next';

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <Page>
      <Typography tag='h3' className='px-4 pb-4'>
        {t('welcome', { name: 'Ali' })}
      </Typography>
      <GridLayout columns={12} rows={2}>
        <Appointments colSpan={6} />
        <Appointments colSpan={6} />
        <Appointments colSpan={6} />
        <Appointments colSpan={6} />
      </GridLayout>
    </Page>
  );
};

export default HomePage;
