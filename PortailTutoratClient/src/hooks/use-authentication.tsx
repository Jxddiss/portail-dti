import { useAuth } from 'react-oidc-context';

export type TUser = {
  email: string;
  firstname: string;
  lastname: string;
  avatar: string;
  fullname: string;
};

const useAuthentication = () => {
  const auth = useAuth();

  const ignoreSignIn = false;

  auth.isAuthenticated = auth.isAuthenticated || ignoreSignIn;

  const user: TUser | undefined = ignoreSignIn
    ? {
        email: '1365587@crosemont.qc.ca',
        firstname: 'Test',
        lastname: 'User',
        avatar: 'https://robohash.org/testuser-123456789',
        fullname: `Test User`,
      }
    : auth.user
    ? {
        email: auth.user.profile.email ?? '',
        firstname: auth.user.profile.given_name ?? '',
        lastname: auth.user.profile.family_name ?? '',
        avatar: auth.user.profile.picture ?? '',
        fullname: `${auth.user.profile.given_name} ${auth.user.profile.family_name}`,
      }
    : undefined;

  return { auth, user };
};

export { useAuthentication };
