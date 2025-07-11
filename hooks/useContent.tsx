import { PAYMENT_TYPE } from "@/constants/enum";
import { EpisodeInfo } from "@/services/content/types/ContentDetail.type";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

const useContent = () => {
  const dispatch = useAppDispatch();
  const contentState = useAppSelector((state) => state.content);
  const { user, isAuth } = useAppSelector((state) => state.auth);
  const { contentDetail, episodes } = contentState;
  const episodeCurrentIndex = episodes.findIndex((i) => i.isRead);

  const router = useRouter();

  const goViewEpisode = useCallback(
    (episode: EpisodeInfo) => {
      const isPaid = episode.paymentType === PAYMENT_TYPE.PAID;
      const isUnauthenticated = !isAuth && !user;
      const contentId = contentDetail?.content?.id;

      if (isPaid) {
        if (isUnauthenticated) {
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          return;
        }
        dispatch(modalSliceActions.addToQueue({ type: "popup/subscription" }));
        return;
      }

      if (!episode.nonUserViewing && isUnauthenticated) {
        dispatch(
          modalSliceActions.addToQueue({ type: "popup/alert-login-comics" })
        );
        return;
      }

      if (contentId && episode.id) {
        router.push(`/episode-detail/${episode.id}?id=${contentId}`);
      }
    },
    [contentDetail?.content?.id, dispatch, isAuth, router, user]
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

  return {
    ...contentState,
    goViewEpisode,
    onHandleBackList,
    onHandlePrev,
    onHandleNext,
  };
};

export default useContent;
