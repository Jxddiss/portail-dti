import { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren;

const MainContent: FC<Props> = ({ children }) => {
  return <section className='flex items-center gap-2 px-4'>{children}</section>;
};

export { MainContent };
