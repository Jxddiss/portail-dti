import { Button } from '@/components/ui/button';
import { H3, P } from '@/components/ui/typography';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const AppointmentsPage = () => {
  const [count, setCount] = useState(0);

  const { t } = useTranslation();

  return (
    <div>
      <H3>{t('my_appointments')}</H3>
      <P>Compteur de clic: {count}</P>
      <Button onClick={() => setCount((prev) => prev + 1)} variant={'default'}>
        Bouton shadcn
      </Button>
    </div>
  );
};

export default AppointmentsPage;
