import Logotype from "@/public/logos/logo-detail-episode.svg";
import LogotypeDark from "@/public/logos/logo-modal-dark.svg";
import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import { useTranslations } from "next-intl";

export interface IAdultVerificationModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
    onCancelHandler?: () => void;
  };
}

const AdultVerificationModal = ({
  container,
  propsState,
}: IAdultVerificationModalProps) => {
  const { onConfirmHandler, onCancelHandler } = propsState || {};
  const { onHandleSubmit } = useManageAccount();
  const { isAuth } = useAuth();
  const t = useTranslations("common");

  const handleConfirm = async () => {
    try {
      // Only call API if logged in
      if (isAuth) {
        await onHandleSubmit({ isAdultVerified: true });
      }
      onConfirmHandler?.();
    } catch (error) {
      console.error("Failed to update adult verification status:", error);
    }
  };

  return (
    <AppModal
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
      onCloseHandler={onCancelHandler}
    >
      <div className="flex flex-col text-center w-full">
        <Logotype className="mx-auto dark:hidden" />
        <LogotypeDark className="mx-auto hidden dark:block" />
        <div className="w-full mt-[30px]">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("adult-verification-modal.title")}
          </h2>
          <div className="mt-[5px] text-base font-medium text-secondary/60 dark:text-neutral-gray8/60">
            {t("adult-verification-modal.note")}
          </div>
          <div className="mt-5 flex justify-center">
            <div className="text-base font-bold text-primary">
              {t("adult-verification-modal.checkbox-label")}
            </div>
          </div>
        </div>
      </div>
      <AppButton
        variant="contained"
        color="primary"
        size="m"
        className="mx-auto w-full mt-14"
        onClick={handleConfirm}
      >
        {t("adult-verification-modal.button")}
      </AppButton>
    </AppModal>
  );
};

export default AdultVerificationModal;
