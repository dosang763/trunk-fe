import { SettingGroup } from "@/app/classes/API-enum";
// import { LOCAL_STORAGE_KEYS } from "@/app/classes/Storage";
import About from "@/app/components/About";
import DefaultLayout from "@/app/components/layouts/DefaultLayout";
import { authActions } from "@/app/features/auth/authSlice";
import { modalSliceActions } from "@/app/features/modal/modal";
import { useAppDispatch, useAppSelector } from "@/app/hooks/common";
import settingAPI from "@/app/services/query/endpoints/setting";
// import systemApi from "@/app/services/query/endpoints/system";
import type { NextPage } from "next";
import { useRouter } from "next/router";
import { useEffect } from "react";

const Home: NextPage = () => {
  const router = useRouter();
  const { ref } = router.query;
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);

  // const [getPageAccess] = systemApi.useLazyGetMainPageAccessQuery();
  const [getSettingPageAccess] = settingAPI.useLazyGetSettingUserQuery();

  useEffect(() => {
    if (authState.bLoggingOut) {
      dispatch(authActions.logout());
    }
  }, [authState.bLoggingOut, dispatch]);

  useEffect(() => {
    if (authState.bGreeting) {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/verification-email",
          propsState: { email: authState.email },
        })
      );
      dispatch(authActions.setGreeting(false));
    }
  }, [authState.bGreeting, authState.email, dispatch]);

  useEffect(() => {
    if (!authState.isAuth) {
      // const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref);
      // getPageAccess(refStorage ? refStorage : ref ? ref : undefined);
      getSettingPageAccess(SettingGroup.ACCESS_PAGE);
    }
  }, [authState.isAuth, getSettingPageAccess, ref]);

  return (
    <DefaultLayout title="Home" description="Toomic Home Page" bHeaderAlwaysOnTop>
      {/* <div
                className={classNames(
                    "flex flex-row items-center justify-center",
                    "lg:pl-24 lg:pr-6 h-full"
                )}
            >
                <StatisticSystemHomePage className="z-10" />
                <div className="hidden lg:block w-1/2"></div>
                <div
                    className="absolute left-0 top-10 bottom-0 right-20 hidden lg:block bg-no-repeat bg-right-bottom bg-contain"
                    style={{ backgroundImage: "url(/images/backgrounds/home-page-01.png)" }}
                ></div>
            </div> */}
      <About />
    </DefaultLayout>
  );
};

export default Home;
