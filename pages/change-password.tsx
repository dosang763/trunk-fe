import { NextPage } from "next";
import { useCallback } from "react";
import { ChangePasswordForm } from "../app/components/ChangePasswordForm";
import Header from "../app/components/commons/Header";
import { MainMenu } from "../app/components/commons/MainMenu";
import LoginDecorator from "../app/components/LoginDecorator";
import { useAuthentication } from "../app/hooks/authentication";
import { useAppSelector, useGlobalContainer } from "../app/hooks/common";

const ChangePassword: NextPage = () => {
  const bAuthenticated = useAuthentication(false);
  const accessibilityState = useAppSelector((state) => state.accessibility);
  const globalContainer = useGlobalContainer();

  const renderMainMenu = useCallback(() => {
    if (!accessibilityState.bMenuOn) return null;
    if (!globalContainer) return null;
    return <MainMenu container={globalContainer} />;
  }, [accessibilityState.bMenuOn, globalContainer]);

  return bAuthenticated ? (
    <div className="flex flex-col justify-between items-stretch min-h-screen">
      <Header className="lg:hidden" bAlwaysOnTop />
      {renderMainMenu()}
      <div className="flex flex-row justify-between items-stretch grow">
        <LoginDecorator className="hidden lg:block w-1/2 h-full" />

        <div className="flex flex-col justify-center items-center grow shrink bg-[#F8F8F8] dark:bg-[#0f0f0f]">
          <ChangePasswordForm />
        </div>
      </div>
    </div>
  ) : null;
};

export default ChangePassword;
