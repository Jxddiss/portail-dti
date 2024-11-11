import { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren;

const MainContent: FC<Props> = ({ children }) => {
  return <div className={'flex flex-col w-full h-full md:p-4'}>{children}</div>;
};

export { MainContent };
