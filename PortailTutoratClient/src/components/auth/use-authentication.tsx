import { User } from 'oidc-client-ts';
import { useAuth } from 'react-oidc-context';
import { TUser } from '../../types/auth.types';

const fakeUser: TUser = {
  email: '1365587@crosemont.qc.ca',
  firstname: 'Test',
  lastname: 'User',
  avatar: 'https://robohash.org/testuser-123456789',
  fullname: `Test User`,
};

const convertToUser = (user: User | null | undefined): TUser | undefined => {
  return user
    ? {
        email: user.profile.email ?? '',
        firstname: user.profile.given_name ?? '',
        lastname: user.profile.family_name ?? '',
        avatar: user.profile.picture ?? '',
        fullname: `${user.profile.given_name} ${user.profile.family_name}`,
      }
    : undefined;
};

const useAuthentication = () => {
  const auth = useAuth();

  const ignoreAuth = false;

  auth.isAuthenticated = auth.isAuthenticated || ignoreAuth;
  const authUser = convertToUser(auth.user);
  const user = ignoreAuth ? fakeUser : authUser;

  return { auth, user };
};

export { useAuthentication };
