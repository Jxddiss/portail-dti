import { AuthProviderProps } from 'react-oidc-context';

export const oidcConfig: AuthProviderProps = {
  authority: 'https://localhost:7000',
  client_id: 'client-react',
  redirect_uri: 'http://localhost:3000/',
  post_logout_redirect_uri: 'http://localhost:3000/',
  loadUserInfo: true,
  scope: 'openid email offline_access profile scp:apitutorat',
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};
