"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import Main from "./Main";
// import DrawerMenu from "./DrawerMenu";

const UserLayout = ({
  children,
  hideFooter,
  className,
}: {
  children: React.ReactNode;
  hideFooter?: boolean;
  className?: string;
}) => {
  const pathname = usePathname();
  const isEpisodeReader = pathname?.includes("/episodes/") ?? false;
  //   const location = useLocation();
  //   useEffect(() => {
  //     window.scrollTo(0, 0);
  //   }, [location]);
  if (isEpisodeReader) {
    // Do not use common layout for episode reader routes
    return (
      <>
        <Main id="app-main" className={className}>
          {children}
        </Main>
      </>
    );
  }

  return (
    <>
      <Header bAlwaysOnTop />
      {/* <DrawerMenu /> */}
      <Main id="app-main" className={className}>
        {children}
      </Main>
      {hideFooter ? null : <Footer />}
    </>
  );
};

export default UserLayout;
