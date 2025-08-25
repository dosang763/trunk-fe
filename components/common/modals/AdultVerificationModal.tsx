import Logotype from "@/public/icons/Logotype.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import { useTranslations } from "next-intl";

export interface IAdultVerificationModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
  };
}

const AdultVerificationModal = ({
  container,
  propsState,
}: IAdultVerificationModalProps) => {
  const { onConfirmHandler } = propsState || {};
  const { onHandleSubmit } = useManageAccount();
  const t = useTranslations("common");
  const handleConfirm = async () => {
    try {
      await onHandleSubmit({ isAdultVerified: true });
      onConfirmHandler?.();
    } catch (error) {
      console.error("Failed to update adult verification status:", error);
    }
  };

  return (
    <AppModal
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col text-center w-full">
        <Logotype className="mx-auto" />
        <div className="w-full mt-[30px]">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("adult-verification-modal.title")}
          </h2>
          <div className="mt-[5px] text-base font-medium text-secondary/60">
            {t("adult-verification-modal.note")}
          </div>
          <div className="mt-5 text-huge font-bold text-primary">
            {t("adult-verification-modal.button")}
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
