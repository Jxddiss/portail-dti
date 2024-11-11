import { useTranslation } from 'react-i18next';
import { GridLayout } from '@/components/grid/grid-layout';
import { StatsWidget } from '@/components/widgets/stats/stats-widget';
import { Fragment } from 'react/jsx-runtime';
import { Typography } from '@/components/typography/typography';
import { Button } from '@/components/ui/button';
import { Timer } from 'lucide-react';

const HoursPage = () => {
  const { t } = useTranslation();

  const renderPDF = () => {};

  return (
    <Fragment>
      <Typography tag='h2' variant='title' size='xlarge' className='pb-4'>
        {t('sidebar.my_hours')}
      </Typography>
      <GridLayout variant='singleElement'>
        <StatsWidget widthSize='full' className='aspect-auto' />
      </GridLayout>
      <div className='flex justify-end'>
        <Button onClick={renderPDF}>
          <Timer />
          Générer ma feuille de temps
        </Button>
      </div>
    </Fragment>
  );
};

export default HoursPage;
