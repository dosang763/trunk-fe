"use client";

import classNames from "classnames";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import EpisodeDetailImages from "./EpisodeDetailImages";
import AppLoading from "@/components/common/AppLoading";
import { BACKGROUND_COLOR, SETTING_KEY } from "@/constants/enum";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import useContent from "@/hooks/useContent";
import EpisodeDetailFooter from "./EpisodeDetailFooter";
import EpisodeDetailHeader from "./EpisodeDetailHeader";
import useModal from "@/hooks/useModal";
import { useTranslations } from "next-intl";

interface ReadEpisodeProps {
  id: string;
  idContent?: string;
}
const ReadEpisode = ({ id, idContent }: ReadEpisodeProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const { isAuth } = useAppSelector((state) => state.auth);
  const [isHiddenHeaderFooter, setIsHiddenHeaderFooter] = useState(false);
  const dispatch = useAppDispatch();
  const { episodeDetail, contentDetail } = useContent();
  const isBGWhite = episodeDetail?.bgColor === BACKGROUND_COLOR.WHITE;
  const { openModal } = useModal();
  const t = useTranslations("common");

  useLayoutEffect(() => {
    (async () => {
      if (id && idContent) {
        setIsLoading(true);
        await Promise.all([
          dispatch(contentAsyncActions.getEpisodeDetail({ id: Number(id) })),
          dispatch(
            contentAsyncActions.getContentDetail({ id: Number(idContent) })
          ),
        ]);
        dispatch(contentActions.setIsReadEpisode(Number(id)));
        setIsLoading(false);
        //if not access > redirect to comic detail
      }
    })();
  }, [dispatch, id, idContent, isAuth]);
  useLayoutEffect(() => {
    const handleScroll = () => {
      // setIsHiddenHeaderFooter(true);
      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight;
      // const top = window.pageYOffset === 0;
      if (bottom) {
        // console.log(bottom, top);
        setIsHiddenHeaderFooter(false);
      }
      // handleCompleteR2e(true);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useLayoutEffect(() => {
    return () => {
      dispatch(contentActions.resetEpisodeDetail());
    };
  }, [dispatch]);
  useLayoutEffect(() => {
    if (id && idContent && contentDetail) {
      //Save episode id to local storage
      dispatch(
        contentWatchedActions.setSingleContent({
          contentId: Number(idContent),
          episodeId: Number(id),
          contentInfo: {
            id: contentDetail.content.id,
            title: contentDetail.content.title,
            imagePc: contentDetail.content.imagePc,
          },
          language: contentDetail.content.language.key,
        })
      );
    }
  }, [contentDetail, dispatch, id, idContent]);

  return (
    <>
      <AppLoading open={isLoading} className="backdrop-brightness-50" />
      <div
        className={classNames(
          "relative mx-auto w-full min-h-screen h-fit",
          "flex flex-col justify-start items-stretch",
          {
            "bg-white": isBGWhite,
            "bg-black": !isBGWhite,
          }
        )}
      >
        <EpisodeDetailHeader isHiddenHeader={isHiddenHeaderFooter} />
        <EpisodeDetailImages
          contentDetail={contentDetail}
          episodeDetail={episodeDetail}
          setIsHiddenHeaderFooter={setIsHiddenHeaderFooter}
        />
        <EpisodeDetailFooter
          isHiddenHeaderFooter={isHiddenHeaderFooter}
          isFirstEpisode={
            contentDetail?.content.episodes.findIndex(
              (i) => i.id === episodeDetail?.id
            ) === 0
          }
          isLastEpisode={
            contentDetail?.content.episodes.findIndex(
              (i) => i.id === episodeDetail?.id
            ) ===
            (contentDetail?.content.episodes.length || 0) - 1
          }
          handleShowLastEpisodeModal={() => {
            openModal({
              type: "popup/last-episode",
              propsState: {
                description:
                  contentDetail?.content.contentSettings?.findIndex(
                    (i) => i.setting?.key === SETTING_KEY.COMPLETED
                  ) ?? -1 > -1
                    ? t("episode.last-episode-description-2")
                    : t("episode.last-episode-description"),
              },
            });
          }}
        />
      </div>
    </>
  );
};

export default ReadEpisode;
