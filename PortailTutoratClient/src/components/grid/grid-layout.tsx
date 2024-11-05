import { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren;

const GridLayout: FC<Props> = ({ children }) => {
  return (
    <section className={`grid w-full h-full px-4 grid-cols-12 gap-3 pb-4`}>
      {children}
    </section>
  );
};

export { GridLayout };
