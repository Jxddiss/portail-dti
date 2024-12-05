import { User } from 'oidc-client-ts';
import { useAuth } from 'react-oidc-context';
import { TUser } from '../../types/auth.types';
import { Role } from '@/enums/roles';

const fakeUser: TUser = {
  email: '1365587@crosemont.qc.ca',
  prénom: 'Test',
  nom: 'User',
  avatar: 'https://robohash.org/testuser-123456789',
  role: [Role.Tutor],
};

const convertToUser = (user: User | null | undefined): TUser | undefined => {
  return user
    ? {
        id: user.profile.sub,
        email: user.profile.email ?? '',
        prénom: user.profile.given_name ?? '',
        nom: user.profile.family_name ?? '',
        avatar: user.profile.picture ?? '',
        role: (user.profile.role as Role[]) ?? [],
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
