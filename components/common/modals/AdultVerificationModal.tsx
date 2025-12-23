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
      cssWelcome={classNames("w-[480px] md:h-[292px]", "!px-[30px]")}
      onCloseHandler={handleClose}
    >
      <div className="flex text-center w-full px-5">
        <div className="w-full">
          <h2 className="leading-[28px] font-bold dark:text-white mt-[23px] text-[30px]">
            {t("adult-verification-modal.title")}
          </h2>
          <div className="mt-[36px] leading-[130%] flex flex-col gap-4 mb-[45px] dark:text-neutral-gray8/60 whitespace-pre-line">
            {t("adult-verification-modal.note")}
          </div>
          <div className="flex flex-row mt-[30px] text-base leading-[22px] font-[600] gap-2.5 ">
            <AppButton
              onClick={handleClose}
              variant="outlined"
              color="tertiary"
              size="m"
              className="text-[18px] leading-[24px] min-w-[100px] font-semibold"
            >
              {t("button.no")}
            </AppButton>
            <AppButton
              onClick={handleConfirm}
              variant="contained"
              color="primary"
              size="m"
              className="flex-1 text-[18px] leading-[24px] font-semibold min-w-[270px]"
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
