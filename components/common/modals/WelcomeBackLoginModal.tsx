import EmailIcon from "@/public/icons/email.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import SocialLogin from "@/components/pages/login/SocialLogin";
import { Link } from "@/i18n/routing";
import useAuth from "@/hooks/useAuth";
import { useCallback } from "react";
import useModal from "@/hooks/useModal";

export interface IWelcomeBackLoginModalProps {
  container: HTMLElement;
}

const WelcomeBackLoginModal = ({ container }: IWelcomeBackLoginModalProps) => {
  const { openModal, shift } = useModal();
  const { loginInfo, setLoginInfo } = useAuth();
  const onHandleLoginAgain = useCallback(() => {
    shift();
    openModal({
      type: "popup/login",
      propsState: {
        email: loginInfo?.email,
      },
    });
  }, [loginInfo?.email, openModal, shift]);
  return (
    <AppModal
      container={container}
      onCloseHandler={() => {
        setLoginInfo({
          showSignBackInModal: false,
        });
      }}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            Sign back in!
          </h2>
          <div className="mt-[30px] text-base font-medium text-primary2">
            You last signed in using this method.
          </div>
          <AppButton
            variant="contained"
            color="secondary"
            size="m"
            className="mx-auto w-full relative shadow-lg mt-2.5"
            onClick={onHandleLoginAgain}
          >
            <EmailIcon className="mr-2 absolute left-5" />
            <span>{loginInfo?.email}</span>
          </AppButton>
          <div className="border-t border-[#545456]/16 mt-[30px] pt-[20px] flex flex-col gap-2.5">
            <div className="text-sm font-bold text-secondary/60">
              Log in with a different account
            </div>
            <SocialLogin />
          </div>
          <div className="mt-[30px] text-tiny leading-[130%] font-medium text-secondary/60">
            By creating an account, I agree to the{" "}
            <Link href="#" className="underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="underline">
              Privacy Policy
            </Link>
            . of DUNK24
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default WelcomeBackLoginModal;
