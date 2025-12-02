import AppButton from "@/components/base/AppButton";
import AppModal from "@/components/base/AppModal";
import { useTranslations } from "next-intl";

export interface IGoodbyeModalProps {
  container: HTMLElement;
  propsState?: {
    onConfirmHandler?: () => void;
    onCloseHandler?: () => void;
  };
}

const GoodbyeModal = ({ container, propsState }: IGoodbyeModalProps) => {
  const { onCloseHandler, onConfirmHandler } = propsState || {};
  const t = useTranslations("common");
  return (
    <AppModal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("manage-account.goodbye-modal.title")}
          </h2>
          <div className="text-base font-medium text-secondary/60 dark:text-neutral-gray8/60 mt-[15px] flex flex-col gap-4 mb-[50px]">
            {t("manage-account.goodbye-modal.note")}
          </div>
          <AppButton
            onClick={onConfirmHandler}
            variant="contained"
            color="secondary"
            size="m"
            className="mx-auto w-full !dark:text-primary2 text-[18px] leading-[24px]"
          >
            {t("button.ok")}
          </AppButton>
        </div>
      </div>
    </AppModal>
  );
};

export default GoodbyeModal;
