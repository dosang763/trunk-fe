"use client";

import { BACKGROUND_COLOR, SETTING_KEY } from "@/constants/enum";
import useContent from "@/hooks/useContent";
import useModal from "@/hooks/useModal";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useState } from "react";
import EpisodeDetailFooter from "./EpisodeDetailFooter";
import EpisodeDetailHeader from "./EpisodeDetailHeader";
import EpisodeDetailImages from "./EpisodeDetailImages";

interface ReadEpisodeProps {
  id: string;
  idContent?: string;
}
const ReadEpisode = ({ id, idContent }: ReadEpisodeProps) => {
  const { isAuth } = useAppSelector((state) => state.auth);
  const [isHiddenHeaderFooter, setIsHiddenHeaderFooter] = useState(false);
  const dispatch = useAppDispatch();
  const { episodeDetail, contentDetail } = useContent();
  const isBGWhite = episodeDetail?.bgColor === BACKGROUND_COLOR.WHITE;
  const { openModal } = useModal();
  const t = useTranslations("common");
  const [isLastEpisode, setIsLastEpisode] = useState(false);


  useEffect(() => {
    if (!episodeDetail || !contentDetail) {
      document.title = "SmileToon - 404";
    } else {
      document.title = `${episodeDetail.content.title} | Episode ${episodeDetail?.episodeString || episodeDetail?.episodeNumber
        } - SmileToon`;
    }
  }, [episodeDetail, contentDetail]);

  useLayoutEffect(() => {
    (async () => {
      if (id && idContent) {
        dispatch(accessibilityActions.setLoading(true))
        await Promise.all([
          dispatch(contentAsyncActions.getEpisodeDetail({ id: Number(id) })),
          dispatch(
            contentAsyncActions.getContentDetail({ id: Number(idContent) })
          ),
        ]);
        dispatch(contentActions.setIsReadEpisode(Number(id)));
        dispatch(accessibilityActions.setLoading(false))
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
      const top = window.pageYOffset === 0;
      if (top || bottom) {
        // console.log(bottom, top);
        setIsHiddenHeaderFooter(false);
      } else {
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
          isAdult: contentDetail.content.isAdult,
          totalEpisodeCount: contentDetail.content.episodes.length,
        })
      );
    }
  }, [contentDetail, dispatch, id, idContent]);


  useEffect(() => {
    if (
      contentDetail?.content.contentSettings
        .map((i) => i.setting?.key)
        .includes(SETTING_KEY.COMPLETED)
    ) {
      setIsLastEpisode(true);
    }
  }, [contentDetail]);

  return (
    <>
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
                  isLastEpisode === true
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
