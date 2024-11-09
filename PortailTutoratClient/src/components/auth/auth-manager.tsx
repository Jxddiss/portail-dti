import { useAuthentication } from '@/components/auth/use-authentication';
import { FC, PropsWithChildren, useEffect, useState } from 'react';
import { hasAuthParams } from 'react-oidc-context';

type Props = PropsWithChildren;

const AuthManager: FC<Props> = ({ children }) => {
  const { auth } = useAuthentication();

  const [hasTriedSignin, setHasTriedSignin] = useState(false);

  useEffect(() => {
    if (
      !hasAuthParams() &&
      !auth.isAuthenticated &&
      !auth.activeNavigator &&
      !auth.isLoading &&
      !hasTriedSignin
    ) {
      auth.signinRedirect();
      setHasTriedSignin(true);
    }
  }, [auth, hasTriedSignin]);

  if (!auth.isAuthenticated) {
    return <div className='w-full h-full bg-background'></div>;
  }

  return children;
};

export { AuthManager };
