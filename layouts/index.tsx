import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Main from "./Main";
// import DrawerMenu from "./DrawerMenu";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  //   const location = useLocation();
  //   useEffect(() => {
  //     window.scrollTo(0, 0);
  //   }, [location]);

  return (
    <>
      <Header bAlwaysOnTop />
      {/* <DrawerMenu /> */}
      <Main id="app-main">{children}</Main>
      <Footer />
    </>
  );
};

export default UserLayout;
