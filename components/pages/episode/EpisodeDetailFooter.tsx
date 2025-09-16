import NextSliderIcon from "@/public/icons/next-slider.svg";
import MenuListIcon from "@/public/icons/menu-list.svg";

import AppButton from "@/components/base/AppButton";
import useContent from "@/hooks/useContent";
import classNames from "classnames";
import { useTranslations } from "next-intl";

interface EpisodeDetailFooterProps {
  isHiddenHeaderFooter: boolean;
  isFirstEpisode?: boolean;
  isLastEpisode?: boolean;
  handleShowLastEpisodeModal?: () => void;
}
const EpisodeDetailFooter = ({
  isHiddenHeaderFooter,
  isFirstEpisode,
  isLastEpisode,
  handleShowLastEpisodeModal,
}: EpisodeDetailFooterProps) => {
  const { onHandleBackList, onHandleNext, onHandlePrev } = useContent();
  const t = useTranslations("common");
  return (
    <div
      className={classNames(
        "fixed bottom-0 left-0 right-0 transition-transform duration-300 text-white flex justify-center items-center gap-2 bg-[rgba(47,47,47,1)] h-[44px] lg:h-[66px] w-full transform",
        {
          "translate-y-full": isHiddenHeaderFooter,
        }
      )}
    >
      <AppButton
        variant="custom"
        className="px-3.5 py-2 gap-1 hover:text-primary leading-[21px]"
        onClick={onHandlePrev}
        disabled={isFirstEpisode}
      >
        <NextSliderIcon className="rotate-180" />
        <span className="hidden lg:block">{t("episode.previous")}</span>
      </AppButton>
      <div
        className={classNames(
          "relative top-1/2 -translate-y-1/2 h-[20%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray8/16"
        )}
      />
      <AppButton
        variant="custom"
        className="px-3.5 py-2 gap-1 hover:text-primary leading-[21px]"
        onClick={onHandleBackList}
      >
        <MenuListIcon />
        <span className="hidden lg:block">{t("episode.list")}</span>
      </AppButton>
      <div
        className={classNames(
          "relative top-1/2 -translate-y-1/2 h-[20%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray8/16"
        )}
      />
      <AppButton
        variant="custom"
        className="px-3.5 py-2 gap-1 hover:text-primary leading-[21px]"
        onClick={() => {
          if (isLastEpisode) {
            handleShowLastEpisodeModal?.();
            return;
          }
          onHandleNext();
        }}
      >
        <span className="hidden lg:block">{t("episode.next")}</span>
        <NextSliderIcon />
      </AppButton>
    </div>
  );
};

export default EpisodeDetailFooter;
