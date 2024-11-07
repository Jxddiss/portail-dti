import { FC, PropsWithChildren } from "react";
import { SidebarInset } from "../ui/sidebar";
import { MainHeader } from "./main-header";

type Props = PropsWithChildren;

const Main: FC<Props> = ({ children }) => {
  return (
    <SidebarInset>
      <MainHeader
        className={" sticky top-0 left-0 w-full z-50 backdrop-blur-sm border-b"}
      />
      {children}
    </SidebarInset>
  );
};

export { Main };
