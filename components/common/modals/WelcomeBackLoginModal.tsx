import {
  getLoginMethodIcon,
  getSocialMethodWelcome,
} from "@/utils/methodIconHelper";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import SocialLogin from "@/components/pages/login/SocialLogin";
import { Link } from "@/i18n/routing";
import useAuth from "@/hooks/useAuth";
import { useCallback } from "react";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useTheme } from "@/hooks/useTheme";
import TwitterLoginIcon from "@/public/icons/x-twitter-white.svg";
import TwitterLoginIconDark from "@/public/icons/x-twitter.svg";

export interface IWelcomeBackLoginModalProps {
  container: HTMLElement;
}

const WelcomeBackLoginModal = ({ container }: IWelcomeBackLoginModalProps) => {
  const t = useTranslations("common");
  const { openModal, shift } = useModal();
  const { loginInfo, setLoginInfo } = useAuth();
  const [isMobile] = useWindowResizeMobile(768);
  const { isDarkMode } = useTheme();

  const onHandleLoginAgain = useCallback(() => {
    shift();
    openModal({
      type: "popup/login",
      propsState: {
        email: loginInfo?.email,
        method: loginInfo?.method,
      },
    });
  }, [loginInfo?.email, loginInfo?.method, openModal, shift]);

  return (
    <AppModal
      container={container}
      onCloseHandler={() => {
        setLoginInfo({
          ...loginInfo,
          showSignBackInModal: false,
        });
      }}
      className="w-[405px] px-3 xs:px-[30px] py-[30px] xs:py-10 "
      cssWelcome="!px-[30px] !py-[40px]"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("welcome-back-login-modal.title")}
          </h2>
          <div className="mt-[30px] text-base font-medium text-primary2 dark:text-white">
            {t("welcome-back-login-modal.note")}
          </div>
          <AppButton
            variant="contained"
            color="secondary"
            size="m"
            className="mx-auto w-full relative shadow-lg mt-2.5"
            onClick={onHandleLoginAgain}
          >
            {getSocialMethodWelcome(
              loginInfo?.method,
              isDarkMode,
              `${!isMobile ? "mr-2 left-5 absolute " : "mr-[5px]"}`
            )}
            <span className="text-nowrap overflow-hidden text-ellipsis max-w-[calc(100%_-_40px)]">
              {loginInfo?.email}
            </span>
          </AppButton>
          <div className="border-t border-[#545456]/16 mt-[30px] pt-[20px] flex flex-col gap-2.5">
            <div className="text-sm font-bold text-secondary/60 dark:text-neutral-gray8/60">
              {t("welcome-back-login-modal.log-in-with-different-account")}
            </div>
            <SocialLogin currentModalType="popup/welcome-back-login" />
          </div>
          <div className="mt-[30px] text-tiny leading-[130%] font-medium text-secondary/60 dark:text-neutral-gray8/30">
            {t("log-in.log-in-note")}{" "}
            <Link href="#" className="underline">
              {t("log-in.terms")}
            </Link>{" "}
            {t("log-in.and")}{" "}
            <Link href="#" className="underline">
              {t("log-in.privacy")}
            </Link>
            . {t("log-in.of-smiletoon")}
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default WelcomeBackLoginModal;
