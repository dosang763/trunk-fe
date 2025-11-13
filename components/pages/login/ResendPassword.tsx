"use client";

import EmailIcon from "@/public/icons/email.svg";

import classNames from "classnames";
import { useTranslations } from "next-intl";
type Props = {
  email?: string;
  setStep?: (step: number) => void;
  onResend: () => void;
};

const ResendPassword: React.FC<Props> = ({ email, setStep, onResend }) => {
  const t = useTranslations("common");
  return (
    <>
      <div
        className={classNames(
          "resend-password-form max-w-full pt-[30px] pb-[20px] px-5 lg:px-0 m-auto"
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col">
          <div className="flex items-center gap-[15px]">
            <div className="w-[44px] h-[44px] bg-blue1 rounded-[10px] flex justify-center items-center dark:bg-[#263957]">
              <EmailIcon className="text-[#2196F3]" />
            </div>

            <h2 className="font-bold dark:text-white">
              {t("resend-password.title")} 
            </h2>
          </div>
          <div className="text-sm text-primary2 font-medium mt-[30px] dark:text-white">
            {t("resend-password.note")}
            <div className="text-huge leading-[150%] text-blue font-semibold">
              {email}
            </div>
          </div>
          <div className="text-sm leading-[20px] text-secondary/60 mt-[15px] dark:text-neutral-gray8/60">
            {t("resend-password.check-spam")}
          </div>
          <div className="text-sm leading-[20px] bg-tertiary/8 rounded-[5px] p-[10px] mt-[50px] dark:text-white tracking-[-0.3px]">
            {t("resend-password.did-not-get-email")}{" "}
            <span
              className="text-blue cursor-pointer underline"
              onClick={() => onResend()}
            >
              {t("resend-password.resend-link")}
            </span>
          </div>
          <div className="text-sm leading-[20px] bg-tertiary/8 rounded-[5px] p-[10px] mt-[5px] dark:text-white tracking-[-0.3px]">
            {t("resend-password.wrong-email-address")}{" "}
            <span
              className="text-blue cursor-pointer underline"
              onClick={() => setStep?.(0)}
            >
              {t("resend-password.change-email-address")}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResendPassword;
