import './App.css';
import { Layout } from './app/layout';
import { Router } from './components/router/router';
import { ThemeProvider } from './components/theme/theme-provider';

function App() {
  return (
    <ThemeProvider defaultTheme='dark' storageKey='tutorat-theme'>
      <Layout>
        <Router />
      </Layout>
    </ThemeProvider>
  );
}

export default App;
