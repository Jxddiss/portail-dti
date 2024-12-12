import { AuthProviderProps } from 'react-oidc-context';
import { WebStorageStateStore } from 'oidc-client-ts';

const storagePrefix = 'dti.';
const authority = 'https://localhost:7000';
const client_id = 'client-react';

const DEFAULT_ACCESS_TOKEN = `${storagePrefix}user:${authority}:${client_id}`;

const webStorage = new WebStorageStateStore({
  store: localStorage,
  prefix: storagePrefix,
});

export const oidcConfig: AuthProviderProps = {
  authority,
  client_id,
  redirect_uri: 'https://localhost:3000/',
  post_logout_redirect_uri: 'https://localhost:3000/',
  loadUserInfo: true,
  scope: 'openid email offline_access profile apitutorat roles',
  userStore: webStorage,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

export const getAccessToken = (): string => {
  const { access_token } = JSON.parse(
    localStorage.getItem(DEFAULT_ACCESS_TOKEN) ?? ''
  );

  return access_token ?? '';
};
