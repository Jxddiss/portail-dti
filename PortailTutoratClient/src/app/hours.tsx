import { useTranslation } from 'react-i18next';
import { GridLayout } from '@/components/grid/grid-layout';
import { StatsWidget } from '@/components/widgets/stats/stats-widget';
import { Fragment } from 'react/jsx-runtime';
import { Typography } from '@/components/typography/typography';

const HoursPage = () => {
  const { t } = useTranslation();

  return (
    <Fragment>
      <Typography
        tag='h2'
        variant='title'
        size='xlarge'
        className='p-4 md:p-0 md:pb-4'
      >
        {t('hours.title')}
      </Typography>
      <GridLayout variant='singleElement'>
        <StatsWidget
          widthSize='full'
          className='aspect-auto'
          showGenerateButton
        />
      </GridLayout>
    </Fragment>
  );
};

export default HoursPage;
