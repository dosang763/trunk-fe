import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
// import { useAppDispatch } from "@/stores/hook";
import classNames from "classnames";

export interface IVerificationEmailModalProps {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState?: {
    email: string;
  };
}

const VerificationEmailModal = ({
  container,
  onCloseHandler,
  propsState,
}: IVerificationEmailModalProps) => {
  // const [resendEmail, { isError, error, isSuccess }] = authApi.useResendEmailMutation();
  // const dispatch = useAppDispatch();

  // const handleResendMail = useCallback(() => {
  //   if (propsState && propsState.email) {
  //     resendEmail({
  //       email: propsState?.email || "",
  //     });
  //   }
  // }, [propsState, resendEmail]);

  return (
    <AppModal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[500px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="">
          Logo
          <div className="text-h4 font-semibold mt-6 dark:text-white">
            Verification email sent
          </div>
          <div
            className={classNames(
              "flex lg:flex-row flex-col justify-center items-center",
              "mt-6 text-base whitespace-nowrap dark:text-white"
            )}
          >
            An email has been sent to {propsState?.email}
          </div>
          <div className="flex flex-row justify-center items-center text-base mt-1 dark:text-gray-6">
            Please click the account verification link attached in that email to
            finish setting up your account.
          </div>
          <div className="flex flex-col mt-[30px] text-base leading-[22px] font-[600]">
            <div className="text-[#EE312F]">Didn’t receive email?</div>
            <AppButton
              // onClick={handleResendMail}
              className="btn-primary mt-[10px] rounded-[10px] h-[44px]"
            >
              Re-send email
            </AppButton>
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default VerificationEmailModal;
