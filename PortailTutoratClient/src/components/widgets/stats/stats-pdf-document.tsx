import { Document, Page, Text } from '@react-pdf/renderer';
import { ComponentProps, FC } from 'react';
import StatsDownloadButton from './stats-download-button';
import { useTranslation } from 'react-i18next';

type Props = ComponentProps<typeof StatsDownloadButton>;

const StatsPdfDocument: FC<Props> = ({ date }) => {
  const { t } = useTranslation();

  return (
    <Document>
      <Page size='A4'>
        <Text>{t('sidebar.my_hours')}</Text>
        <Text>{date.toString()}</Text>
      </Page>
    </Document>
  );
};

export { StatsPdfDocument };
