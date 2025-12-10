"use client";

import useContent from "@/hooks/useContent";
import { useRouter } from "@/i18n/routing";
import { SAFE_MODE_VALUE } from "@/stores/auth/authSlice";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import EpisodeInfo from "./EpisodeInfo";
import EpisodeList from "./EpisodeList";
import LoadingLogo from "@/components/base/LoadingLogo";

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
  const [isLoading, setIsLoading] = useState(true);

  // Check if content should be blocked
  const shouldBlock =
    contentDetail?.content &&
    contentDetail.content.isAdult &&
    safeMode === SAFE_MODE_VALUE.ACTIVE;

  useEffect(() => {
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

  useEffect(() => {
    let isMounted = true;
    if (id) {
      setIsLoading(true);
      dispatch(contentAsyncActions.getContentDetail({ id: Number(id) }))
        .unwrap()
        .then(() => {
          if (!isMounted) return;
          setIsLoading(false);
        })
        .catch((err: any) => {
          if (!isMounted) return;
          const statusCode = err?.statusCode ?? err?.status;
          if (
            (statusCode === 400 || statusCode === 404) &&
            !hasRedirectedRef.current
          ) {
            hasRedirectedRef.current = true;
            const pathname =
              typeof window !== "undefined" ? window.location.pathname : "";
            const locale = pathname.split("/")[1] || "en";
            router.replace(`/${locale}/not-found`);
            return;
          }
          setIsLoading(false);
        });
    }

    return () => {
      isMounted = false;
      dispatch(contentActions.resetContentDetail());
      dispatch(contentActions.resetPopularSameGenre());
      resetEpisodeList();
    };
  }, [dispatch, id, resetEpisodeList, router]);

  useEffect(() => {
    if (!contentDetail) return;

    if (
      safeMode === SAFE_MODE_VALUE.ACTIVE &&
      contentDetail.content.isAdult === true
    ) {
      router.push("/");
    }
  }, [contentDetail, safeMode, router]);

  if (isLoading) return <LoadingLogo />;

  return (
    <>
      <div className="container max-w-6xl1 mx-auto xl:px-5 xl:pt-[30px] xl:pb-10 md:pb-[60px]">
        <div className="flex flex-col items-center xl:flex-row xl:items-start xl:justify-between xl:gap-10">
          <div className="flex flex-col w-full xl:w-auto">
            <EpisodeInfo id={id} />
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
