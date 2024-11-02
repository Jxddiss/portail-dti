import { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { H2, P } from './components/ui/typography';
import Layout from './components/sidebar/layout';
import { ThemeProvider } from './components/theme/theme-provider';

function App() {
  const [count, setCount] = useState(0);

  return (
    <ThemeProvider defaultTheme='dark' storageKey='tutorat-theme'>
      <Layout>
        <H2>Plateforme de tutorat en React avec shadcn</H2>
        <P>Compteur de clic: {count}</P>
        <Button
          onClick={() => setCount((prev) => prev + 1)}
          variant={'default'}
        >
          Bouton shadcn
        </Button>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
