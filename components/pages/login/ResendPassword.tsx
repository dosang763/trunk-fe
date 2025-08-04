"use client";

import EmailIcon from "@/public/icons/email.svg";

import classNames from "classnames";
type Props = {
  email?: string;
  setStep?: (step: number) => void;
};

const ResendPassword: React.FC<Props> = ({ email, setStep }) => {
  return (
    <>
      <div
        className={classNames(
          "resend-password-form max-w-full pt-[30px] pb-[20px] px-5 lg:px-0 m-auto"
        )}
      >
        <div className="max-w-full lg:max-w-[335px] w-full m-auto flex flex-col">
          <div className="flex items-center gap-[15px]">
            <div className="w-[44px] h-[44px] bg-blue1 rounded-[10px] flex justify-center items-center">
              <EmailIcon className="text-[#2196F3]" />
            </div>

            <h2 className="font-bold">Check your email! </h2>
          </div>
          <div className="title-sm text-primary2 font-medium mt-[30px]">
            We just sent a link to reset your password to
            <div className="text-huge leading-[150%] text-blue font-semibold">
              {email}
            </div>
          </div>
          <div className="title-sm leading-[20px] text-secondary/60 mt-[15px]">
            Sometimes it might land in your spam folder, so make sure to check
            there too!
          </div>
          <div className="text-sm leading-[20px] bg-tertiary/8 rounded-[5px] p-[10px] mt-[50px]">
            Didn’t get the email?{" "}
            <span
              className="text-blue cursor-pointer underline"
              onClick={() => setStep?.(0)}
            >
              Resend Link
            </span>
          </div>
          <div className="text-sm leading-[20px] bg-tertiary/8 rounded-[5px] p-[10px] mt-[5px]">
            Wrong email address?{" "}
            <span
              className="text-blue cursor-pointer underline"
              onClick={() => setStep?.(0)}
            >
              Change Email Address
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResendPassword;
