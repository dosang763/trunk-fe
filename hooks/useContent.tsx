import { PAYMENT_TYPE } from "@/constants/enum";
import { EpisodeInfo } from "@/services/content/types/ContentDetail.type";
import { contentActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

const useContent = () => {
  const dispatch = useAppDispatch();
  const contentState = useAppSelector((state) => state.content);
  const { user, isAuth, isHasSubscription } = useAppSelector(
    (state) => state.auth
  );
  const { contentDetail, episodes } = contentState;
  const episodeCurrentIndex = episodes.findIndex((i) => i.isRead);

  const router = useRouter();

  const goViewEpisode = useCallback(
    (episode: EpisodeInfo) => {
      console.log(episode);

      const isPaid = episode.paymentType === PAYMENT_TYPE.PAID;
      const isUnauthenticated = !isAuth && !user;
      const contentId = contentDetail?.content?.id;
      const episodeDetailUrl = `/episode-detail/${episode.id}?id=${contentId}`;

      if (isPaid) {
        if (isUnauthenticated) {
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

      if (!episode.nonUserViewing && isUnauthenticated) {
        dispatch(
          modalSliceActions.addToQueue({ type: "popup/alert-login-comics" })
        );
        return;
      }

      if (contentId && episode.id) {
        router.push(episodeDetailUrl);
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
