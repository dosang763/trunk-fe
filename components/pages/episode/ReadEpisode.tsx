"use client";

import classNames from "classnames";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";

import { BACKGROUND_COLOR, PAYMENT_TYPE, SETTING_KEY } from "@/constants/enum";
import useContent from "@/hooks/useContent";
import useModal from "@/hooks/useModal";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { useAppDispatch } from "@/stores/hook";

import useAuth from "@/hooks/useAuth";
import { useRouter } from "@/i18n/routing";
import EpisodeDetailFooter from "./EpisodeDetailFooter";
import EpisodeDetailHeader from "./EpisodeDetailHeader";
import EpisodeDetailImages from "./EpisodeDetailImages";
import LoadingLogo from "@/components/base/LoadingLogo";

interface ReadEpisodeProps {
  id: string;
  idContent?: string;
}

const ReadEpisode = ({ id, idContent }: ReadEpisodeProps) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const t = useTranslations("common");
  const { openModal } = useModal();
  const { episodeDetail, contentDetail, onHandleBackList } = useContent();
  const { isAuth, isActiveMyPlan, activeVip } = useAuth();

  const [isHiddenHeaderFooter, setIsHiddenHeaderFooter] = useState(false);
  const [isLastEpisode, setIsLastEpisode] = useState(false);
  const [isNoAccess, setIsNoAccess] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  const isBGWhite = episodeDetail?.bgColor === BACKGROUND_COLOR.WHITE;

  // ===================== 📌 LOAD DATA =====================
  const loadEpisodeData = useCallback(async () => {
    if (!id || !idContent) return;
    dispatch(accessibilityActions.setLoading(true));
    setIsLoading(true);
    let didRedirect = false; // English: track if we redirected to not-found
    try {
      await Promise.all([
        dispatch(
          contentAsyncActions.getEpisodeDetail({ id: Number(id) })
        ).unwrap(),
        dispatch(
          contentAsyncActions.getContentDetail({ id: Number(idContent) })
        ).unwrap(),
      ]);
      dispatch(contentActions.setIsReadEpisode(Number(id)));
      // English: data fetched successfully, stop loading
      setIsLoading(false);
    } catch (err: any) {
      const statusCode = err?.statusCode ?? err?.status;
      if (statusCode === 404 || statusCode === 400) {
        // English: keep loading and redirect immediately
        didRedirect = true;
        setIsLoading(true);
        const pathname =
          typeof window !== "undefined" ? window.location.pathname : "";
        const locale = pathname.split("/")[1] || "en";
        router.replace(`/${locale}/not-found`);
      } else {
        // English: stop loading on other errors
        setIsLoading(false);
      }
    } finally {
      // English: keep loading if redirected; otherwise ensure accessibility loading cleared
      dispatch(accessibilityActions.setLoading(false));
    }
  }, [dispatch, id, idContent, router]);

  useLayoutEffect(() => {
    loadEpisodeData();
    return () => {
      dispatch(contentActions.resetEpisodeDetail());
    };
  }, [loadEpisodeData, dispatch]);

  // ===================== 📌 DOCUMENT TITLE =====================
  useEffect(() => {
    if (!episodeDetail || !contentDetail) {
      document.title = "SmileToon";
      return;
    }
    const { title } = episodeDetail.content;
    const ep = episodeDetail.episodeString || episodeDetail.episodeNumber;
    document.title = `${title} | Episode ${ep} - SmileToon`;
  }, [episodeDetail, contentDetail]);

  // ===================== 📌 SAVE HISTORY TO LOCAL STORAGE =====================
  useEffect(() => {
    if (!contentDetail || !id || !idContent) return;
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
  }, [contentDetail, dispatch, id, idContent]);

  // ===================== 📌 CHECK LAST EPISODE =====================
  useEffect(() => {
    if (!contentDetail) return;
    const completed = contentDetail.content.contentSettings.some(
      (i) => i.setting?.key === SETTING_KEY.COMPLETED
    );
    setIsLastEpisode(completed);
  }, [contentDetail]);

  // ===================== 📌 CHECK ACCESS PERMISSION =====================
  useEffect(() => {
    if (!episodeDetail) return;

    const isPaid = episodeDetail.paymentType === PAYMENT_TYPE.PAID;
    const isFreeForGuest = episodeDetail.noneUserViewing === true;

    const noAccess =
      (!isAuth && !isFreeForGuest) ||
      (isAuth && isPaid && !isActiveMyPlan && !activeVip);

    setIsNoAccess(noAccess || false);
    if (noAccess) {
      onHandleBackList();
    }
  }, [episodeDetail, isAuth, isActiveMyPlan, activeVip]);

  // ===================== 📌 SCROLL EVENT =====================
  useLayoutEffect(() => {
    const handleScroll = () => {
      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight;
      const top = window.pageYOffset === 0;
      setIsHiddenHeaderFooter(!(top || bottom));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ===================== 📌 RENDER =====================
  const currentEpisodeIndex = contentDetail?.content.episodes.findIndex(
    (i) => i.id === episodeDetail?.id
  );
  const totalEpisodes = contentDetail?.content.episodes.length ?? 0;

  const isFirstEpisode = currentEpisodeIndex === 0;
  const isLastEpInList = currentEpisodeIndex === totalEpisodes - 1;

  if (isLoading) return <LoadingLogo />;
  return (
    <div
      className={classNames(
        "relative mx-auto w-full min-h-screen h-fit flex flex-col justify-start items-stretch",
        { "bg-white": isBGWhite, "bg-black": !isBGWhite }
      )}
    >
      <EpisodeDetailHeader isHiddenHeader={isHiddenHeaderFooter} />

      {!isNoAccess && (
        <EpisodeDetailImages
          contentDetail={contentDetail}
          episodeDetail={episodeDetail}
          setIsHiddenHeaderFooter={setIsHiddenHeaderFooter}
        />
      )}

      <EpisodeDetailFooter
        isHiddenHeaderFooter={isHiddenHeaderFooter}
        isFirstEpisode={isFirstEpisode}
        isLastEpisode={isLastEpInList}
        handleShowLastEpisodeModal={() =>
          openModal({
            type: "popup/last-episode",
            propsState: {
              description: isLastEpisode
                ? t("episode.last-episode-description-2")
                : t("episode.last-episode-description"),
            },
          })
        }
      />
    </div>
  );
};

export default ReadEpisode;
