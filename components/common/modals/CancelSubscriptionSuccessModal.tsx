import Logotype from "@/public/icons/Logotype.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import { useTranslations } from "next-intl";
import useModal from "@/hooks/useModal";

export interface ICancelSubscriptionSuccessModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
  };
}

const CancelSubscriptionSuccessModal = ({
  container,
  propsState,
}: ICancelSubscriptionSuccessModalProps) => {
  const t = useTranslations("common");

  const handleConfirm = async () => {
    propsState?.onConfirmHandler?.();
  };

  return (
    <AppModal
      container={container}
      className="w-[460px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col text-center w-full">
        <div className="w-full mt-[30px]">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("manage-account.cancel-subscription-success.title")}
          </h2>
          <div className="mt-[15px] text-base font-medium text-secondary/60 dark:text-neutral-gray8/60 ">
            {t("manage-account.cancel-subscription-success.description")}
          </div>
        </div>
      </div>
      <AppButton
        variant="contained"
        color="secondary"
        size="m"
        className="mx-auto w-full mt-[50px] font-semibold"
        onClick={handleConfirm}
      >
        {t("button.close")}
      </AppButton>
    </AppModal>
  );
};

export default CancelSubscriptionSuccessModal;
