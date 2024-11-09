import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import './i18n/index.ts';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from 'react-oidc-context';
import { ThemeProvider } from './components/theme/theme-provider.tsx';
import { AuthManager } from './components/auth/auth-manager.tsx';
import { oidcConfig } from './components/auth/auth.config.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider {...oidcConfig}>
        <AuthManager>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AuthManager>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>
);
