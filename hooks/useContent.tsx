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
  const { user, isAuth, isActiveMyPlan } = useAppSelector(
    (state) => state.auth
  );
  const { contentDetail, episodes } = contentState;
  const episodeCurrentIndex = episodes.findIndex((i) => i.isRead);
  const { loginInfo } = useAuth();
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [isShowChaperPaid, setIsShowChaperPaid] = useState<boolean>(false);
  const [urlAfterLogin, setUrlAfterLogin] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    if (isAuth && pendingUrl && isShowChaperPaid && isActiveMyPlan) {
      router.push(pendingUrl);
      setPendingUrl(null);
      setIsShowChaperPaid(false);
    } else if (isAuth && pendingUrl && isShowChaperPaid && !isActiveMyPlan) {
      dispatch(modalSliceActions.addToQueue({ type: "popup/subscription" }));
    }
  }, [isAuth, pendingUrl, router, isShowChaperPaid, isActiveMyPlan, dispatch]);

  useEffect(() => {
    if (isAuth && urlAfterLogin) {
      router.push(urlAfterLogin);
      setUrlAfterLogin(null);
    }
  }, [isAuth, urlAfterLogin, router]);

  const handleOpenSubscriptionModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/compactSubscription",
        propsState: {
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
        },
      })
    );
  }, [dispatch]);

  const goViewEpisode = useCallback(
    (episode: EpisodeInfo) => {
      const isPaid = episode.paymentType === PAYMENT_TYPE.PAID;
      const isUnauthenticated = !isAuth && !user;
      const contentId = contentDetail?.content?.id;
      const episodeDetailUrl = `/episode-detail/${episode.id}?id=${contentId}`;

      if (isPaid) {
        setPendingUrl(episodeDetailUrl);
        setIsShowChaperPaid(true);
        if (isUnauthenticated) {
          setUrlAfterLogin(episodeDetailUrl);
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          return;
        }
        if (!isActiveMyPlan) {
          handleOpenSubscriptionModal();
        } else {
          router.push(episodeDetailUrl);
        }
        return;
      }

      if (episode.noneUserViewing === false && !isAuth) {
        setPendingUrl(episodeDetailUrl);
        setUrlAfterLogin(episodeDetailUrl);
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
    [contentDetail?.content?.id, dispatch, isAuth, isActiveMyPlan, router, user]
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
