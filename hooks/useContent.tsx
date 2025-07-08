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
  const { contentDetail } = contentState;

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
        dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
        return;
      }

      if (contentId && episode.id) {
        router.push(`/episode-detail/${episode.id}?id=${contentId}`);
      }
    },
    [contentDetail?.content?.id, dispatch, isAuth, router, user]
  );

  return { ...contentState, goViewEpisode };
};

export default useContent;
