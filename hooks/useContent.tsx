import { PAYMENT_TYPE } from "@/constants/enum";
import { useRouter } from "@/i18n/routing";
import { EpisodeInfo } from "@/services/content/types/ContentDetail.type";
import { contentActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useCallback, useEffect, useState } from "react";
import useAuth from "./useAuth";

const useContent = () => {
  const dispatch = useAppDispatch();
  const contentState = useAppSelector((state) => state.content);
  const { user, isAuth, isHasSubscription } = useAppSelector(
    (state) => state.auth
  );
  const { contentDetail, episodes } = contentState;
  const episodeCurrentIndex = episodes.findIndex((i) => i.isRead);
  const { loginInfo } = useAuth();
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    if (isAuth && pendingUrl) {
      router.push(pendingUrl);
      setPendingUrl(null);
    }
  }, [isAuth, pendingUrl, router]);

  const goViewEpisode = useCallback(
    (episode: EpisodeInfo) => {
      const isPaid = episode.paymentType === PAYMENT_TYPE.PAID;
      const isUnauthenticated = !isAuth && !user;
      const contentId = contentDetail?.content?.id;
      const episodeDetailUrl = `/episode-detail/${episode.id}?id=${contentId}`;

      if (isPaid) {
        if (isUnauthenticated) {
          setPendingUrl(episodeDetailUrl);
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          return;
        }
        if (!isHasSubscription) {
          dispatch(
            modalSliceActions.addToQueue({ type: "popup/subscription" })
          );
        } else {
          router.push(episodeDetailUrl);
        }
        return;
      }

      if (episode.noneUserViewing === false && !isAuth) {
        setPendingUrl(episodeDetailUrl);
        if (loginInfo?.email && !isAuth) {
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          // return;
        } else {
          dispatch(modalSliceActions.addToQueue({ type: "popup/sign-up" }));
          // return;
        }
      } else {
        if (contentId && episode.id) {
          router.push(episodeDetailUrl);
        }
      }
    },
    [
      contentDetail?.content?.id,
      dispatch,
      isAuth,
      isHasSubscription,
      router,
      user,
    ]
  );
  const onHandleBackList = () => {
    router.push(`/episode/${contentDetail?.content.id}`);
  };
  const onHandlePrev = () => {
    const episodePrev =
      episodeCurrentIndex > -1 && episodes[episodeCurrentIndex - 1];
    if (episodePrev) {
      goViewEpisode(episodePrev);
    }
  };
  const onHandleNext = () => {
    const episodeNext = episodes[episodeCurrentIndex + 1];
    if (episodeNext) {
      goViewEpisode(episodeNext);
    }
  };
  const resetEpisodeList = useCallback(() => {
    dispatch(contentActions.resetEpisodeList());
  }, [dispatch]);

  return {
    ...contentState,
    goViewEpisode,
    onHandleBackList,
    onHandlePrev,
    onHandleNext,
    resetEpisodeList,
  };
};

export default useContent;
