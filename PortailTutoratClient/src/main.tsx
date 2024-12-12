import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import './i18n/index.ts';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from 'react-oidc-context';
import { ThemeProvider } from './providers/theme-provider.tsx';
import { AuthManager } from './components/auth/auth-manager.tsx';
import { oidcConfig } from './components/auth/auth.config.ts';
import { DataProvider } from './providers/data-provider.tsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { QueryParamProvider } from 'use-query-params';
import { ReactRouter6Adapter } from 'use-query-params/adapters/react-router-6';
import { SocketProvider } from './providers/socket-provider.tsx';
import { AppointmentBanner } from './components/appointments/appointment-banner.tsx';
import { TooltipProvider } from './components/ui/tooltip.tsx';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider {...oidcConfig}>
          <AuthManager>
            <DataProvider>
              <BrowserRouter>
                <QueryParamProvider adapter={ReactRouter6Adapter}>
                  <SocketProvider>
                    <TooltipProvider>
                      <App />
                      <AppointmentBanner />
                    </TooltipProvider>
                  </SocketProvider>
                </QueryParamProvider>
              </BrowserRouter>
            </DataProvider>
          </AuthManager>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>
);
