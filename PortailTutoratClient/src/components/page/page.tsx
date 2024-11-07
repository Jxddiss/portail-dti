import { FC, PropsWithChildren } from "react";

type Props = PropsWithChildren;

const Page: FC<Props> = ({ children }) => {
  return <div className={"flex flex-col w-full h-full p-4"}>{children}</div>;
};

export { Page };
