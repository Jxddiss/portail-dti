import { Typography } from '@/components/typography/typography';
import { useTranslation } from 'react-i18next';

const AppointmentsPage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <Typography tag='h3'>{t('my_appointments')}</Typography>
    </div>
  );
};

export default AppointmentsPage;
