import AppModal from "@/components/base/AppModal";
import { toastError, toastSuccess } from "@/components/base/Toast";
import ForgotPassword from "@/components/pages/login/ForgotPassword";
import ResendPassword from "@/components/pages/login/ResendPassword";
import { IErrorResponse } from "@/services/type";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch } from "@/stores/hook";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { Rock_Salt } from "next/font/google";
import { BaseHTMLAttributes, useEffect, useState } from "react";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

const rockSalt = Rock_Salt({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
  weight: ["400"],
});

export interface IForgotPasswordModalProps
  extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const ForgotPasswordModal = ({ container }: IForgotPasswordModalProps) => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const [isLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState<string>("");
  const isMobile = useWindowResizeMobile(768);
  useEffect(() => {
    return () => {
      setEmail("");
    };
  }, []);

  const onResend = async () => {
    try {
      await dispatch(authAsyncActions.resendForgotPassword({ email })).unwrap();
      toastSuccess(t("resend-password.resend-link-successfully"));
    } catch (error) {
      toastError((error as IErrorResponse).message);
      console.log(error);
    }
  };

  return (
    <AppModal
      container={container}
      className={classNames(
        "!p-0",
        "!mx-0 !lg:mx-6",
        "w-full lg:w-[800px]",
        "h-[calc(100vh-60px)] max-h-[calc(100vh-60px)]",
        "lg:max-h-[80vh] lg:h-[auto]",
        "absolute lg:relative",
        "top-[30px] lg:top-0",
        "left-0 lg:left-0",
        "rounded-none lg:!rounded-[20px]",
        "!border-l-0 !border-r-0 lg:!border-l-[1px] lg:!border-r-[1px]"
      )}
      cssBg={isMobile ? "!bg-transparent" : "bg-black/40"}
    >
      <div className="flex w-full items-stretch">
        <div className="w-[350px] bg-cover bg-no-repeat bg-center font-rock hidden lg:flex bg-[url(/images/welcome-login.png)] bg-top-left bg-size-[113%] bg-white">
          <div
            className={classNames(
              "top-[24px] left-[38px] absolute text-[30px] text-Label-Primary",
              rockSalt.className
            )}
          >
            Welcome!
          </div>
        </div>
        {isLoading ? (
          <div className="flex flex-1 items-center justify-center min-h-[550px] max-h-[calc(100vh-200px)]">
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-4 last:mr-0">
              {/* <LoadingIcon className="fill-icon-dark animate-spin" /> */}
              Loading...
            </div>
          </div>
        ) : (
          <div className="flex-1 flex-col justify-center items-center grow shrink min-h-[550px]">
            {step === 0 ? (
              <ForgotPassword
                email={email}
                setStep={setStep}
                setEmail={setEmail}
              />
            ) : (
              <ResendPassword
                email={email}
                setStep={setStep}
                onResend={onResend}
              />
            )}
          </div>
        )}
      </div>
    </AppModal>
  );
};

export default ForgotPasswordModal;
