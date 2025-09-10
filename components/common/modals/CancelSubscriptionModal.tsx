import Logotype from "@/public/icons/Logotype.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import { useTranslations } from "next-intl";
import useModal from "@/hooks/useModal";

export interface ICancelSubscriptionModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
  };
}

const CancelSubscriptionModal = ({
  container,
  propsState,
}: ICancelSubscriptionModalProps) => {
  const { onConfirmHandler } = propsState || {};
  const { shift, openModal } = useModal();
  const t = useTranslations("common");

  const handleConfirm = async () => {
    try {
      await onConfirmHandler?.();

      // Close current modal
      shift();

      // Open success confirmation modal
      openModal({
        type: "popup/cancel-subscription-success",
        propsState: {
          title: t("manage-account.cancel-subscription-success.title"),
          description: t(
            "manage-account.cancel-subscription-success.description"
          ),
          confirmText: t("button.ok"),
          onConfirmHandler: () => {
            shift();
          },
          onCloseHandler: () => {
            shift();
          },
        },
      });
    } catch (error) {
      console.error("Failed to cancel subscription:", error);
    }
  };

  return (
    <AppModal
      container={container}
      className="w-[460px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex flex-col text-center w-full">
        <div className="w-full mt-[30px]">
          <h2 className="leading-[130%] font-bold dark:text-white whitespace-pre-line mb-[15px]">
            {t("manage-account.cancel-subscription-modal.title")}
          </h2>
          <div className="mt-[5px] text-base font-medium text-secondary/60 dark:text-neutral-gray8/60 ">
            {t("manage-account.cancel-subscription-modal.note")}{" "}
            <span className="text-red">
              {t("manage-account.cancel-subscription-modal.note-cancel")}
            </span>{" "}
            {t("manage-account.cancel-subscription-modal.note-end")}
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
        {t("manage-account.cancel-subscription-modal.button-confirm")}
      </AppButton>
    </AppModal>
  );
};

export default CancelSubscriptionModal;
