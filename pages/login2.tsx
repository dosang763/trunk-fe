import { NextPage } from "next";
import { useRouter } from "next/router";
import { useCallback, useEffect } from "react";
import { LOCAL_STORAGE_KEYS } from "../app/classes/Storage";
import LoginDecorator from "../app/components/LoginDecorator";
import LoginForm from "../app/components/LoginForm";
import Header from "../app/components/commons/Header";
import { MainMenu } from "../app/components/commons/MainMenu";
import NotFoundComponent from "../app/components/commons/NotFoundComponent";
import { ROUTER } from "../app/constants/route";
import { modalSliceActions } from "../app/features/modal/modal";
import { toastMessageActions } from "../app/features/toastMessage/toastMessageSlice";
import { useAuthentication } from "../app/hooks/authentication";
import { useAppDispatch, useAppSelector, useGlobalContainer } from "../app/hooks/common";

const LoginPrivate: NextPage = () => {
  const router = useRouter();
  const authState = useAppSelector((state) => state.auth);
  const accessibilityState = useAppSelector((state) => state.accessibility);
  // const [isLoading, setLoading] = useState(true);
  const { sanction } = useAppSelector((state) => state.accessibility);
  const dispatch = useAppDispatch();

  // const [getSystemSettingData] = systemApi.useLazyGetSystemSettingDataQuery();

  const globalContainer = useGlobalContainer();
  const bAuthenticated = useAuthentication(false);

  // const [accessPage, setAccessPage] = useState<TSystemSettingData>({
  //     accessPage: 1,
  //     imageAccessPageOff: null,
  // });

  useEffect(() => {
    if (bAuthenticated) {
      if (authState.previousRoute) {
        if (authState.previousRoute.includes("/login2")) {
          router.back();
        } else if (
          authState.previousRoute.includes("/register") ||
          authState.previousRoute.includes(ROUTER.CHANGE_PASSWORD)
        ) {
          router.replace("/");
        } else {
          router.replace(authState.previousRoute);
        }
      } else {
        if (
          !window.history.state.url.includes("/login2") &&
          !window.history.state.url.includes("/register")
        ) {
          router.back();
        } else {
          router.replace("/");
        }
      }

      dispatch(
        toastMessageActions.addToastMessage({
          title: "Login Successful!",
          type: "success",
          id: 200,
        }),
      );

      const { success, error } = router.query;
      if (success) {
        localStorage.setItem(LOCAL_STORAGE_KEYS.syncSuccess, "successfully");
        setTimeout(() => {
          window.close();
        });
      } else if (error) {
        localStorage.setItem(LOCAL_STORAGE_KEYS.syncError, String(error));
        setTimeout(() => {
          window.close();
        });
      }
    }
  }, [bAuthenticated, dispatch, authState.previousRoute, router]);

  // useEffect(() => {
  //     (async () => {
  //         const keyAllowAccessLogin = localStorage.getItem(
  //             LOCAL_STORAGE_KEYS.keyAllowAccessLogin
  //         );
  //         if (!keyAllowAccessLogin || JSON.parse(keyAllowAccessLogin) !== accessLogin) {
  //             const res = await getSystemSettingData(undefined);
  //             if (!res.data) return;
  //             setAccessPage(res?.data?.data);
  //         } else {
  //             setAccessPage({
  //                 accessPage: 1,
  //                 imageAccessPageOff: null,
  //             });
  //         }
  //         setLoading(false);
  //     })();
  // }, [getSystemSettingData]);

  useEffect(() => {
    if (sanction) {
      const message = localStorage.getItem(LOCAL_STORAGE_KEYS.message);
      dispatch(
        modalSliceActions.addToQueueAtBegin({
          type: "popup/reasons-ban",
          propsState: {
            reasons: message,
          },
        }),
      );
    }
  }, [sanction, dispatch]);

  const renderMainMenu = useCallback(() => {
    if (!accessibilityState.bMenuOn) return null;
    if (!globalContainer) return null;
    return <MainMenu container={globalContainer} showLoginBtn={false} />;
  }, [accessibilityState.bMenuOn, globalContainer]);

  return !bAuthenticated && Number(process.env.NEXT_PUBLIC_ALLOW_PRIVATE_LOGIN) ? (
    <div className="flex flex-col justify-between items-stretch min-h-screen">
      <Header className="lg:hidden" bAlwaysOnTop />
      {renderMainMenu()}
      <div className="flex flex-row justify-between items-stretch grow">
        <LoginDecorator className="hidden lg:block w-1/2 h-full" />
        {/* {isLoading ? (
                    <div className="flex flex-1 items-center justify-center">
                        <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
                            <LoadingIcon className="fill-icon-dark animate-spin" />
                        </div>
                    </div>
                ) : ( */}
        <div className="flex flex-col justify-center items-center grow shrink bg-[#F8F8F8] dark:bg-[#0f0f0f]">
          <LoginForm hiddenSocial={true} />
        </div>
        {/* )} */}
      </div>
    </div>
  ) : (
    <NotFoundComponent />
  );
};

export default LoginPrivate;
