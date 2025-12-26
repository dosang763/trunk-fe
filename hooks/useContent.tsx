import { PAYMENT_TYPE } from "@/constants/enum";
import { useRouter } from "@/i18n/routing";
import { EpisodeInfo } from "@/services/content/types/ContentDetail.type";
import { contentActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useCallback, useEffect, useState } from "react";
import useAuth from "./useAuth";
import { useWindowResizeMobile } from "./useWindowResizeMobile";
import { toSlug, getEpisodeDisplayNo } from "@/utils";

const useContent = () => {
  const dispatch = useAppDispatch();
  const [isMdDown] = useWindowResizeMobile(1025);
  const contentState = useAppSelector((state) => state.content);
  const { user, isAuth, isActiveMyPlan, profile, loginInfo, activeVip } =
    useAuth();
  const { contentDetail, episodes } = contentState;
  const episodeCurrentIndex = episodes.findIndex((i) => i.isRead);
  const [pendingUrl, setPendingUrl] = useState<string | null>(null);
  const [isShowChaperPaid, setIsShowChaperPaid] = useState<boolean>(false);

  const router = useRouter();

  useEffect(() => {
    if (isAuth && pendingUrl) {
      if (isShowChaperPaid && (isActiveMyPlan || activeVip)) {
        router.push(pendingUrl);
        setPendingUrl(null);
        setIsShowChaperPaid(false);
      } else if (isShowChaperPaid && profile && !isActiveMyPlan) {
        handleOpenSubscriptionModal();
      } else if (!isShowChaperPaid) {
        router.push(pendingUrl);
        setPendingUrl(null);
      }
    }
  }, [
    isAuth,
    pendingUrl,
    router,
    isShowChaperPaid,
    profile,
    isActiveMyPlan,
    activeVip,
    dispatch,
  ]);

  const handleOpenSubscriptionModal = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/compactSubscription",
        propsState: {
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
            setPendingUrl(null);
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
      const episodeDetailUrl = `/${contentId}/${toSlug(
        contentDetail?.content?.title || ""
      )}/episodes/${getEpisodeDisplayNo(episode)}`;

      if (isPaid) {
        setPendingUrl(episodeDetailUrl);
        setIsShowChaperPaid(true);
        if (isUnauthenticated) {
          dispatch(modalSliceActions.shiftFromQueue());
          dispatch(modalSliceActions.addToQueue({ type: "popup/login" }));
          return;
        }
        if (activeVip) {
          router.push(episodeDetailUrl);
          return;
        } else if (!isActiveMyPlan) {
          handleOpenSubscriptionModal();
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
      isActiveMyPlan,
      activeVip,
      router,
      user,
    ]
  );
  const onHandleBackList = () => {
    router.push(
      `/${contentDetail?.content?.id}/${toSlug(
        contentDetail?.content?.title || ""
      )}`
    );
  };
  const onHandleBackHome = () => {
    router.push("/");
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
    onHandleBackHome,
    onHandlePrev,
    onHandleNext,
    resetEpisodeList,
  };
};

export default useContent;
