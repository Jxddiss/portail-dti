import { AuthProviderProps } from "react-oidc-context";
import { WebStorageStateStore } from "oidc-client-ts";

export const oidcConfig: AuthProviderProps = {
  authority: "https://localhost:7000",
  client_id: "client-react",
  redirect_uri: "http://localhost:3000/",
  post_logout_redirect_uri: "http://localhost:3000/",
  loadUserInfo: true,
  scope: "openid email offline_access profile apitutorat",
  userStore: new WebStorageStateStore({ store: localStorage, prefix: "dti" }),
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};
