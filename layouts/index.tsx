import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Main from "./Main";
// import DrawerMenu from "./DrawerMenu";

const UserLayout = ({
  children,
  hideFooter,
}: {
  children: React.ReactNode;
  hideFooter?: boolean;
}) => {
  //   const location = useLocation();
  //   useEffect(() => {
  //     window.scrollTo(0, 0);
  //   }, [location]);

  return (
    <>
      <Header bAlwaysOnTop />
      {/* <DrawerMenu /> */}
      <Main id="app-main">{children}</Main>
      {hideFooter ? null : <Footer />}
    </>
  );
};

export default UserLayout;
