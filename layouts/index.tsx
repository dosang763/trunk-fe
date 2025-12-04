import React from "react";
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
  //   const location = useLocation();
  //   useEffect(() => {
  //     window.scrollTo(0, 0);
  //   }, [location]);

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
