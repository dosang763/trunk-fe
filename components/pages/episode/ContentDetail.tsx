"use client";

import useContent from "@/hooks/useContent";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { SAFE_MODE_VALUE } from "@/stores/auth/authSlice";
import { useRouter } from "@/i18n/routing";
import { useLayoutEffect, useEffect, useState, useRef } from "react";
import EpisodeInfo from "./EpisodeInfo";
import EpisodeList from "./EpisodeList";
import PopularSameGenre from "./PopularSameGenre";

interface ComicDetailProps {
  id: string;
}
const ComicDetail = ({ id }: ComicDetailProps) => {
  const dispatch = useAppDispatch();
  const { resetEpisodeList } = useContent();
  const { contentDetail, safeMode } = useAppSelector((state) => ({
    contentDetail: state.content.contentDetail,
    safeMode: state.auth.safeMode,
  }));
  const router = useRouter();
  const hasRedirectedRef = useRef(false);

  // Check if content should be blocked
  const shouldBlock =
    contentDetail?.content &&
    contentDetail.content.isAdult &&
    safeMode === SAFE_MODE_VALUE.ACTIVE;

  useLayoutEffect(() => {
    if (
      shouldBlock &&
      !hasRedirectedRef.current &&
      id &&
      contentDetail?.content?.id === Number(id)
    ) {
      const pathname = window.location.pathname;
      const isOnEpisodePage = pathname.includes("/episode");

      if (isOnEpisodePage) {
        hasRedirectedRef.current = true;
        dispatch(contentActions.resetContentDetail());
        resetEpisodeList();
        window.location.href = "/";
      }
    }
  }, [shouldBlock, id, contentDetail, dispatch, resetEpisodeList, router]);

  useLayoutEffect(() => {
    (async () => {
      if (id) {
        dispatch(accessibilityActions.setLoading(true));
        await dispatch(
          contentAsyncActions.getContentDetail({ id: Number(id) })
        ).finally(() => dispatch(accessibilityActions.setLoading(false)));
      }
    })();

    return () => {
      dispatch(contentActions.resetContentDetail());
      dispatch(contentActions.resetPopularSameGenre());
      resetEpisodeList();
    };
  }, [dispatch, id, resetEpisodeList]);

  useEffect(() => {
    if (!contentDetail) return;

    if (
      safeMode === SAFE_MODE_VALUE.ACTIVE &&
      contentDetail.content.isAdult === true
    ) {
      router.push("/");
    }
  }, [contentDetail, safeMode, router]);

  return (
    <>
      <div className="container max-w-6xl1 mx-auto xl:px-5 xl:pt-[30px] xl:pb-10 md:pb-[60px]">
        <div className="flex flex-col items-center xl:flex-row xl:items-start xl:justify-between xl:gap-10">
          <div className="flex flex-col w-full xl:w-auto">
            <EpisodeInfo />
            <div className="xl:hidden">
              <EpisodeList />
            </div>
            {/* <PopularSameGenre /> */}
          </div>
          <div className="hidden xl:block h-full w-full">
            <EpisodeList />
          </div>
        </div>
      </div>
    </>
  );
};

export default ComicDetail;
