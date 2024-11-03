import { Button } from '@/components/ui/button';
import { H3, P } from '@/components/ui/typography';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const TutorRequestsPage = () => {
  const [count, setCount] = useState(0);

  const { t } = useTranslation();

  return (
    <div>
      <H3>{t('explore_requests')}</H3>
      <P>Compteur de clic: {count}</P>
      <Button onClick={() => setCount((prev) => prev + 1)} variant={'default'}>
        Bouton shadcn
      </Button>
    </div>
  );
};

export default TutorRequestsPage;
