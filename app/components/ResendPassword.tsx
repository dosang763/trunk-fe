import classNames from "classnames";
import Email from "./icons/Email";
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
            <Email className="w-[44px] h-[44px]" />
            <div className="title-h2 text-Label-Primary dark:text-Dark-Label-Primary">
              Check your email! 
            </div>
          </div>
          <div className="title-small-m text-Label-Primary dark:text-Dark-Label-Primary mt-[30px]">
            We just sent a link to reset your password to
            <div className="title-small-m text-State-Positive">{email}</div>
          </div>
          <div className="title-small-r text-Label-Secondary dark:text-Dark-Label-Secondary mt-[15px]">
            Sometimes it might land in your spam folder, so make sure to check there too!
          </div>
          <div className="title-small-r bg-Fills-Quaternary dark:bg-Dark-Fills-Quaternary rounded-[5px] p-[10px] mt-[50px]">
            Didn’t get the email?{" "}
            <span
              className="text-State-Positive cursor-pointer"
              onClick={() => setStep && setStep(0)}
            >
              Resend Link
            </span>
          </div>
          <div className="title-small-r bg-Fills-Quaternary dark:bg-Dark-Fills-Quaternary rounded-[5px] p-[10px] mt-[5px]">
            Wrong email address?{" "}
            <span
              className="text-State-Positive cursor-pointer"
              onClick={() => setStep && setStep(0)}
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
