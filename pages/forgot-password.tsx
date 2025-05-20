import React, { useCallback, useEffect, useState } from "react";
import { NextPage } from "next";
import ForgotPasswordComponent from "../app/components/ForgotPassword";
import LoginDecorator from "../app/components/LoginDecorator";
import Header from "../app/components/commons/Header";
import { useAppSelector, useGlobalContainer } from "../app/hooks/common";
import { MainMenu } from "../app/components/commons/MainMenu";
import { useAuthentication } from "../app/hooks/authentication";
import { useRouter } from "next/router";
import systemApi from "../app/services/query/endpoints/system";
import { TSystemSettingData } from "../app/classes/System";
import Image from "next/image";
import LoadingIcon from "../app/components/icons/LoadingIcon";
import { LOCAL_STORAGE_KEYS } from "../app/classes/Storage";
import { accessLogin } from "../app/constants/key";

const ForgotPassword: NextPage = () => {
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const [isLoading, setLoading] = useState(true);
  const router = useRouter();

  const bAuthenticated = useAuthentication(false);

  const globalContainer = useGlobalContainer();
  const [getSystemSettingData] = systemApi.useLazyGetSystemSettingDataQuery();

  const [accessPage, setAccessPage] = useState<TSystemSettingData>({
    accessPage: 1,
    imageAccessPageOff: null,
  });

  const renderMainMenu = useCallback(() => {
    if (!accessibilityState.bMenuOn) return null;
    if (!globalContainer) return null;
    return <MainMenu container={globalContainer} showLoginBtn={false} />;
  }, [accessibilityState.bMenuOn, globalContainer]);

  useEffect(() => {
    if (bAuthenticated) {
      router.push("/");
    }
  }, [bAuthenticated, router]);

  useEffect(() => {
    (async () => {
      const keyAllowAccessLogin = localStorage.getItem(LOCAL_STORAGE_KEYS.keyAllowAccessLogin);
      if (!keyAllowAccessLogin || JSON.parse(keyAllowAccessLogin) !== accessLogin) {
        const res = await getSystemSettingData(undefined);
        if (!res.data) return;
        setAccessPage(res?.data?.data);
      } else {
        setAccessPage({
          accessPage: 1,
          imageAccessPageOff: null,
        });
      }
      setLoading(false);
    })();
  }, [getSystemSettingData]);

  return (
    <div className="flex flex-col justify-between items-stretch min-h-screen">
      <Header className="lg:hidden" bAlwaysOnTop />
      {renderMainMenu()}
      <div className="flex flex-row justify-between items-stretch grow ">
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
              <ForgotPasswordComponent />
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
  );
};

export default ForgotPassword;
