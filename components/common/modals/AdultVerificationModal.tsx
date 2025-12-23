import Logotype from "@/public/logos/logo-detail-episode2.svg";
import LogotypeDark from "@/public/logos/logo-modal-dark2.svg";
import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import { useTranslations } from "next-intl";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import classNames from "classnames";

export interface IAdultVerificationModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const AdultVerificationModal = ({
  container,
  propsState,
}: IAdultVerificationModalProps) => {
  const { onConfirmHandler, onCloseHandler } = propsState || {};
  const { onHandleSubmit } = useManageAccount();
  const { isAuth } = useAuth();
  const t = useTranslations("common");
  const dispatch = useAppDispatch();

  const handleClose = () => {
    onCloseHandler?.();
    dispatch(modalSliceActions.shiftFromQueue());
  };

  const handleConfirm = async () => {
    try {
      // Only call API if logged in
      if (isAuth) {
        await onHandleSubmit({ isAdultVerified: true });
      }
      onConfirmHandler?.();
      dispatch(modalSliceActions.shiftFromQueue());
    } catch (error) {
      console.error("Failed to update adult verification status:", error);
    }
  };

  return (
    <AppModal
      container={container}
      cssWelcome={classNames(
        "w-[480px] md:h-[292px]",
        "!px-[19px] !py-[29px] lg:!px-[29px] lg:!py-[39px]"
      )}
      onCloseHandler={handleClose}
    >
      <div className="flex text-center w-full lg:px-5">
        <div className="w-full">
          <h2 className="leading-[28px] font-bold dark:text-[#F5F5F5]  text-[24px] lg:text-[30px] mt-[20px] lg:mt-[13px] ">
            {t("adult-verification-modal.title")}
          </h2>
          <div className="mt-[22px] lg:mt-[36px] tracking-[-0.5px] lg:tracking-[0] leading-[130%] flex flex-col gap-4 mb-[30px] lg:mb-[45px] dark:text-neutral-gray8/60 whitespace-pre-line text-[14px] lg:text-[16px] font-medium">
            {t("adult-verification-modal.note")}
          </div>
          <div className="flex flex-row  gap-2.5 ">
            <AppButton
              onClick={handleClose}
              variant="outlined"
              color="tertiary"
              size="m"
              className="text-[18px] leading-[24px] min-w-[100px] font-semibold dark:text-[#F5F5F5]!"
            >
              {t("button.no")}
            </AppButton>
            <AppButton
              onClick={handleConfirm}
              variant="contained"
              color="primary"
              size="m"
              className="flex-1 text-[18px] leading-[24px] font-semibold border-0!"
            >
              {t("button.yes")}
            </AppButton>
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default AdultVerificationModal;
