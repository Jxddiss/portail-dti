import { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren;

const Page: FC<Props> = ({ children }) => {
  return <div className={'flex flex-col w-full h-full'}>{children}</div>;
};

export { Page };
