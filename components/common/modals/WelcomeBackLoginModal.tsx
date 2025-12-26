import { getSocialMethodWelcome } from "@/utils/methodIconHelper";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import SocialLogin from "@/components/pages/login/SocialLogin";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import { useTheme } from "@/hooks/useTheme";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { Link } from "@/i18n/routing";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { EUserLoginMethod } from "@/stores/auth/authSlice";
import { LOCAL_STORAGE_KEYS } from "@/classes/Storage";
import classNames from "classnames";

export interface IWelcomeBackLoginModalProps {
  container: HTMLElement;
}
import { clearSocialLoginError } from "@/stores/auth/socialService";
import { tabList } from "@/components/pages/help/helper";

const WelcomeBackLoginModal = ({ container }: IWelcomeBackLoginModalProps) => {
  const t = useTranslations("common");
  const { openModal, shift } = useModal();
  const { loginInfo, setLoginInfo } = useAuth();
  const [isMobile] = useWindowResizeMobile(768);
  const { isDarkMode } = useTheme();
  const socialError = useAppSelector((state) => state.socialLogin.error);
  const dispatch = useAppDispatch();
  const [errorDeletedAccount, setErrorDeletedAccount] = useState(false);
  const [errorSignIn, setErrorSignIn] = useState<React.ReactNode>("");

  const onHandleLoginAgain = useCallback(() => {
    const method = loginInfo?.method;

    if (!method || method === EUserLoginMethod.NORMAL) {
      shift();
      openModal({
        type: "popup/login",
        propsState: {
          email: loginInfo?.email,
          method: loginInfo?.method,
        },
      });
      return;
    }

    const provider = method as unknown as string;

    localStorage.setItem("social_login_modal_type", "popup/welcome-back-login");

    const refStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.ref) || "";
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const loginUrl = `${baseUrl}/auth/social/${provider}?ref=${refStorage}`;

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = loginUrl;
    } else {
      const left = window.innerWidth / 2 - 250;
      const top = window.innerHeight / 2 - 250;
      window.open(
        loginUrl,
        "_blank",
        `width=500,height=500,top=${top},left=${left},noopener,noreferrer`
      );
    }
  }, [loginInfo?.email, loginInfo?.method, openModal, shift]);

  const onHandleLoginWithDifferentEmail = useCallback(() => {
    // Close this modal and open the email login popup
    shift();
    openModal({
      type: "popup/login",
      propsState: {},
    });
  }, [openModal, shift]);

  const handleLinkClick = useCallback(() => {
    shift();
    setLoginInfo({
      ...loginInfo,
      showSignBackInModal: false,
    });
    setErrorDeletedAccount(false);
    setErrorSignIn("");
  }, [shift, loginInfo, setLoginInfo]);

  useEffect(() => {
    if (socialError === "this_account_has_been_deleted") {
      setErrorDeletedAccount(true);
      dispatch(clearSocialLoginError());
    } else if (socialError === "user_sanction_not_expired") {
      const supportEmail = t("log-in.user-sanction-not-expired.support-email");
      const subject = encodeURIComponent(
        t("log-in.user-sanction-not-expired.mailto-subject")
      );
      const body = encodeURIComponent(
        t("log-in.user-sanction-not-expired.mailto-body")
      );
      setErrorSignIn(
        <div className="text-sm text-center leading-5 text-primary2 dark:text-white bg-red1 dark:bg-red2 px-[5px] py-2.5 mt-4 rounded-lg">
          {t("log-in.user-sanction-not-expired.title")}
          <br />
          <div className="max-w-[285px] m-auto">
            {t("log-in.user-sanction-not-expired.message")}
          </div>
          <div className="text-blue mt-2.5">
            {t("log-in.user-sanction-not-expired.support-label")}{" "}
            <a
              href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
              className="text-blue hover:underline"
            >
              {supportEmail}
            </a>
          </div>
        </div>
      );
      dispatch(clearSocialLoginError());
    }
  }, [socialError]);

  return (
    <AppModal
      container={container}
      onCloseHandler={() => {
        setLoginInfo({
          ...loginInfo,
          showSignBackInModal: false,
        });
        setErrorDeletedAccount(false);
        setErrorSignIn("");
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
            <span
              className={classNames(
                "text-nowrap overflow-hidden text-ellipsis max-w-[calc(100%_-_40px)]",
                !isMobile ? "ml-[20px]" : "ml-0"
              )}
            >
              {loginInfo?.email}
            </span>
          </AppButton>
          <div className="mt-2.5">
            <button
              type="button"
              onClick={onHandleLoginWithDifferentEmail}
              className="text-blue text-sm font-bold underline decoration-blue/50 decoration-1 text-center leading-[130%] tracking-[-0.5%]"
            >
              {t("welcome-back-login-modal.log-in-with-different-email")}
            </button>
          </div>
          {errorSignIn && errorSignIn}
          {errorDeletedAccount && (
            <div className="px-[5px] mt-[10px] py-[10px] rounded-lg bg-red1 dark:bg-red2 text-center">
              <span className="text-[14px] leading-[20px] text-primary2 dark:text-white whitespace-pre-line">
                {t("social-login.account-deleted-message")}
              </span>
            </div>
          )}
          <div className="border-t border-[#545456]/16 mt-[30px] pt-[20px] flex flex-col gap-2.5">
            <div className="text-sm font-bold text-secondary/60 dark:text-neutral-gray8/60">
              {t("welcome-back-login-modal.log-in-with-different-account")}
            </div>
            <SocialLogin currentModalType="popup/welcome-back-login" />
          </div>
          <div className="mt-[30px] text-tiny leading-[130%] font-medium text-secondary/60 dark:text-neutral-gray8/30">
            {t("log-in.log-in-note")}{" "}
            <Link
              href={`/help/${tabList[3].value}`}
              className="underline"
              onClick={handleLinkClick}
            >
              {t("log-in.terms")}
            </Link>{" "}
            {t("log-in.and")}{" "}
            <Link
              href={`/help/${tabList[5].value}`}
              className="underline"
              onClick={handleLinkClick}
            >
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
