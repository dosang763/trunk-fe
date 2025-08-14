import Logotype from "@/public/icons/Logotype.svg";

import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useModal from "@/hooks/useModal";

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

  const handleConfirm = async () => {
    try {
      await onHandleSubmit({ isAdultVerified: true });
      // Call the original onConfirmHandler if provided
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
            Ready to unlock the full experience?
          </h2>
          <div className="mt-[5px] text-base font-medium text-secondary/60">
            To explore everything from top to bottom, just confirm you're 18 or
            older.
          </div>
          <div className="mt-5 text-huge font-bold text-primary">
            I'm over the age of 18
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
        Get In
      </AppButton>
    </AppModal>
  );
};

export default AdultVerificationModal;
