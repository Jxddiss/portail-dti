import { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { H3, P } from './components/ui/typography';
import { Layout } from './app/layout';
import { ThemeProvider } from './components/theme/theme-provider';
import { useTranslation } from 'react-i18next';

function App() {
  const [count, setCount] = useState(0);

  const { t } = useTranslation();

  return (
    <ThemeProvider defaultTheme='dark' storageKey='tutorat-theme'>
      <Layout>
        <div>
          <H3>{t('welcome', { name: 'Ali' })}</H3>
          <P>Compteur de clic: {count}</P>
          <Button
            onClick={() => setCount((prev) => prev + 1)}
            variant={'default'}
          >
            Bouton shadcn
          </Button>
        </div>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
