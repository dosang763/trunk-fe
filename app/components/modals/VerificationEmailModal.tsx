import Image from "next/image";
import Modal from "../bases/Modal";
import { shortenString } from "../../utils/format";
import { useCallback, useContext, useEffect } from "react";
import AppContext from "../../contexts/AppContext";
import cn from "classnames";
import { Button } from "../bases/Button";
import authApi from "../../services/query/endpoints/auth";
import { useAppDispatch } from "../../hooks/common";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";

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
  const { lang } = useContext(AppContext).state;
  const [resendEmail, { isError, error, isSuccess }] = authApi.useResendEmailMutation();
  const dispatch = useAppDispatch();

  const handleResendMail = useCallback(() => {
    if (propsState && propsState.email) {
      resendEmail({
        email: propsState?.email || "",
      });
    }
  }, [propsState, resendEmail]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "A verification email has been sent again. Please check your mail",
        }),
      );
    }
  }, [isSuccess, dispatch]);

  useEffect(() => {
    if (isError) {
      const errorMsg = error as Record<string, { message: string; type: string }>;
      dispatch(
        toastMessageActions.addToastMessage({
          type: "danger",
          title: errorMsg.data.message,
        }),
      );
    }
  }, [isError, dispatch]);

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[500px] pt-12 pb-14 lg:px-16"
    >
      <div className="flex text-center w-full">
        <div className="">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/email-verify.svg`}
            alt=""
            width="120px"
            height="120px"
          />
          <div className="text-h4 font-semibold mt-6 dark:text-white">
            {lang["modal/verification-email-sent"]}
          </div>

          <div
            className={cn(
              "flex lg:flex-row flex-col justify-center items-center",
              "mt-6 text-base whitespace-nowrap dark:text-white",
            )}
          >
            {lang["modal/an-email-has-been-sent"]}{" "}
            <div className="font-semibold ml-1">
              {shortenString({ str: propsState?.email as string, maxLength: 20 })}
            </div>
          </div>
          <div className="flex flex-row justify-center items-center text-base mt-1 dark:text-gray-6">
            {lang["modal/please-verification"]}
          </div>
          <div className="flex flex-col mt-[30px] text-base leading-[22px] font-[600]">
            <div className="text-[#EE312F]">{lang["modal/didnt-receive-email"]}</div>
            <Button
              onClick={handleResendMail}
              className="btn-primary mt-[10px] rounded-[10px] h-[44px]"
            >
              {lang["modal/resend-email"]}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default VerificationEmailModal;
