import AppModal from "@/components/base/AppModal";
import { useTranslations } from "next-intl";

export interface ILastEpisodeModalProps {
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

const LastEpisodeModal = ({
  container,
  propsState,
}: ILastEpisodeModalProps) => {
  const t = useTranslations("common");
  const { description, onCloseHandler } = propsState || {};

  return (
    <AppModal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[405px] px-5 xs:px-[30px] py-[30px] xs:py-10"
    >
      <div className="flex text-center w-full">
        <div className="w-full">
          <h2 className="leading-[130%] font-bold dark:text-white">
            {t("episode.last-episode")}
          </h2>
          <div className="flex flex-col gap-4 dark:text-neutral-gray8/60 mt-2.5">
            {description}
          </div>
        </div>
      </div>
    </AppModal>
  );
};

export default LastEpisodeModal;
