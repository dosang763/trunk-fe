import Key24Icon from "@/public/icons/key24.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";

export interface IResetPasswordSuccessModalProps {
  container: HTMLElement;
}
const ResetPasswordSuccessModal = ({
  container,
}: IResetPasswordSuccessModalProps) => {
  const t = useTranslations("common");
  const { openModal, shift } = useModal();
  const onCloseHandler = () => {
    shift();
  };
  const onConfirmHandler = () => {
    shift();
    openModal({
      type: "popup/login",
    });
  };
  return (
    <AppModal
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col text-center w-full">
        <div className="mx-auto p-2.5 bg-blue1 rounded-lg">
          <Key24Icon className="text-blue" />
        </div>
        <div className="w-full mt-5">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("create-new-password.reset-password-success")}
          </h2>
          <div className="mt-2.5 text-base leading-[22px] text-secondary/60 dark:text-neutral-gray8/60 font-medium">
            {t("create-new-password.reset-password-success-note")}
          </div>
          <div className="flex flex-row mt-[50px] text-base leading-[22px] font-[600] gap-2.5">
            <AppButton
              onClick={onCloseHandler}
              variant="outlined"
              color="tertiary"
              size="m"
            >
              {t("button.cancel")}
            </AppButton>
            <AppButton
              onClick={onConfirmHandler}
              variant="contained"
              color="primary"
              size="m"
              className="flex-1"
            >
              {t("forgot-password.log-in")}
            </AppButton>
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default ResetPasswordSuccessModal;
