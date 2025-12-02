import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import { useTranslations } from "next-intl";

export interface IConfirmModalProps {
  container: HTMLElement;
  propsState?: {
    title: string;
    description: string;
    cancelText?: string;
    confirmText?: string;
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const ConfirmModal = ({ container, propsState }: IConfirmModalProps) => {
  const t = useTranslations("common");
  const {
    title = "Title...",
    description = "...",
    cancelText = t("button.cancel"),
    confirmText = t("button.confirm"),
    onCloseHandler,
    onConfirmHandler,
  } = propsState || {};
  return (
    <AppModal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">{title}</h2>
          <div className="mt-[30px] flex flex-col gap-4 mb-[50px] dark:text-white">
            {description}
          </div>
          <div className="flex flex-row mt-[30px] text-base leading-[22px] font-[600] gap-2.5">
            <AppButton
              onClick={onCloseHandler}
              variant="outlined"
              color="tertiary"
              size="m"
              className="text-[18px] leading-[24px]"
            >
              {cancelText}
            </AppButton>
            <AppButton
              onClick={onConfirmHandler}
              variant="contained"
              color="primary"
              size="m"
              className="flex-1 text-[18px] leading-[24px]"
            >
              {confirmText}
            </AppButton>
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default ConfirmModal;
