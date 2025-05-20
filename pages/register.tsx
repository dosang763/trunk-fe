import { NextPage } from "next";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../app/classes/Storage";
import { TSystemSettingData } from "../app/classes/System";
import Header from "../app/components/commons/Header";
import { MainMenu } from "../app/components/commons/MainMenu";
import LoadingIcon from "../app/components/icons/LoadingIcon";
import LoginDecorator from "../app/components/LoginDecorator";
import { RegisterForm } from "../app/components/RegisterForm";
import { useAuthentication } from "../app/hooks/authentication";
import { useAppSelector, useGlobalContainer } from "../app/hooks/common";
import systemApi from "../app/services/query/endpoints/system";
import { accessLogin } from "../app/constants/key";

const RegisterPage: NextPage = () => {
  const router = useRouter();
  const bAuthenticated = useAuthentication(false);
  const globalContainer = useGlobalContainer();
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const [getSystemSettingData] = systemApi.useLazyGetSystemSettingDataQuery();
  const [isLoading, setLoading] = useState(true);

  const [accessPage, setAccessPage] = useState<TSystemSettingData>({
    accessPage: 1,
    imageAccessPageOff: null,
  });

  useEffect(() => {
    if (bAuthenticated) {
      if (window.history.length <= 2) {
        router.push("/");
      } else {
        router.back();
      }
    }
  }, [bAuthenticated, router]);

  useEffect(() => {
    (async () => {
      const keyAllowAccessLogin = localStorage.getItem(LOCAL_STORAGE_KEYS.keyAllowAccessLogin);
      if (!keyAllowAccessLogin || JSON.parse(keyAllowAccessLogin) !== accessLogin) {
        const res = await getSystemSettingData(undefined);
        if (!res.data) return;
        setAccessPage(res?.data?.data);
      }
      setLoading(false);
    })();
  }, [getSystemSettingData]);

  const renderMainMenu = useCallback(() => {
    if (!accessibilityState.bMenuOn) return null;
    if (!globalContainer) return null;
    return <MainMenu container={globalContainer} showLoginBtn={false} />;
  }, [accessibilityState.bMenuOn, globalContainer]);

  return !bAuthenticated ? (
    <div className="flex flex-col justify-between items-stretch min-h-screen">
      <Header className="lg:hidden" bAlwaysOnTop />
      {renderMainMenu()}
      <div className="flex flex-row justify-between items-stretch grow">
        <LoginDecorator className="hidden lg:block w-1/2" />
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              <LoadingIcon className="fill-icon-dark animate-spin" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col justify-center items-center grow shrink bg-white dark:bg-[#0f0f0f]">
            {Number(accessPage.accessPage) ? (
              <RegisterForm />
            ) : (
              <Image
                width="540px"
                height="600px"
                src={String(accessPage.imageAccessPageOff)}
                alt=""
              />
            )}
          </div>
        )}
      </div>
    </div>
  ) : null;
};

export default RegisterPage;
