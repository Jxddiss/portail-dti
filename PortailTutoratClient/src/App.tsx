import { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { H3, P } from './components/ui/typography';
import { Layout } from './app/layout';
import { ThemeProvider } from './components/theme/theme-provider';

function App() {
  const [count, setCount] = useState(0);

  return (
    <ThemeProvider defaultTheme='dark' storageKey='tutorat-theme'>
      <Layout>
        <div>
          <H3>Bienvenue, Ali!</H3>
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
