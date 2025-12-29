import NextSliderIcon from "@/public/icons/next-slider20.svg";
import MenuListIcon from "@/public/icons/menu-list20.svg";
import LogoDetailEpisode from "@/public/logos/logo-ios1.svg";


import AppButton from "@/components/base/AppButton";
import useContent from "@/hooks/useContent";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";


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
  const [isIOS, setIsIOS] = useState(false);


  useEffect(() => {
    const checkIsIOS = () => {
      const userAgent = window.navigator.userAgent;
      return /iPhone|iPad|iPod/i.test(userAgent);
    };
    setIsIOS(checkIsIOS());
  }, []);


  return (
    <div
      className={classNames(
        "fixed bottom-0 left-0 right-0 transition-transform duration-300 text-white flex flex-col justify-end items-center bg-episode-nav-bar w-full transform",
        {
          "translate-y-full": isHiddenHeaderFooter,
          "h-[60px] lg:h-[60px]": !isIOS,
          "h-[130px]": isIOS,
        }
      )}
    >
      <div className="flex justify-center items-center gap-[16px] lg:gap-[20px] h-[60px] w-full">
        <AppButton
          variant="custom"
          className="px-3.5 py-2 gap-3 hover:text-primary leading-[21px]"
          onClick={onHandlePrev}
          disabled={isFirstEpisode}
        >
          <NextSliderIcon className="rotate-180 w-[16px] h-[20px] flex-shrink-0" />
          <span>{t("episode.previous")}</span>
        </AppButton>
        <div
          className={classNames(
            "relative top-1/2 -translate-y-1/2 h-[20%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray8/16"
          )}
        />
        <AppButton
          variant="custom"
          className="px-3.5 py-2 gap-3 hover:text-primary leading-[21px] w-[45px] h-[45px] lg:w-auto lg:h-auto flex items-center justify-center"
          onClick={onHandleBackList}
        >
          <MenuListIcon className="w-[28px] h-[16px] lg:w-[26px] lg:h-[20px] flex-shrink-0 min-w-[28px] min-h-[16px] lg:min-w-[26px] lg:min-h-[20px]" />
          <span className="hidden lg:block">{t("episode.list")}</span>
        </AppButton>
        <div
          className={classNames(
            "relative top-1/2 -translate-y-1/2 h-[20%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray8/16"
          )}
        />
        <AppButton
          variant="custom"
          className="px-3.5 py-2 gap-3 hover:text-primary leading-[21px]"
          onClick={() => {
            if (isLastEpisode) {
              handleShowLastEpisodeModal?.();
              return;
            }
            onHandleNext();
          }}
        >
          <span>{t("episode.next")}</span>
          <NextSliderIcon className="w-[16px] h-[20px] flex-shrink-0" />
        </AppButton>
      </div>
      {isIOS && (
        <div className="h-[70px] w-full flex items-center justify-center">
          <LogoDetailEpisode className=" text-white opacity-50" />
        </div>
      )}
    </div>
  );
};

export default EpisodeDetailFooter;