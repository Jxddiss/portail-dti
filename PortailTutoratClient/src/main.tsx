import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import './i18n/index.ts';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, AuthProviderProps } from 'react-oidc-context';
import { ThemeProvider } from './components/theme/theme-provider.tsx';
import { AuthManager } from './components/auth/auth-manager.tsx';

const oidcConfig: AuthProviderProps = {
  authority: 'https://localhost:7000',
  client_id: 'client-react',
  redirect_uri: 'http://localhost:3000/',
  post_logout_redirect_uri: 'http://localhost:3000/',
  loadUserInfo: true,
  scope: 'openid email offline_access profile',
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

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
