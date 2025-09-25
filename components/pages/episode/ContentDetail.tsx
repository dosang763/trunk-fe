"use client";

import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch } from "@/stores/hook";
import { useLayoutEffect, useState } from "react";
import EpisodeList from "./EpisodeList";
import AppLoading from "@/components/common/AppLoading";
import EpisodeInfo from "./EpisodeInfo";
import useContent from "@/hooks/useContent";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

interface ComicDetailProps {
  id: string;
}
const ComicDetail = ({ id }: ComicDetailProps) => {
  const dispatch = useAppDispatch();
  const [isMobile] = useWindowResizeMobile(768);
  const [isLoading, setIsLoading] = useState(true);
  const { resetEpisodeList } = useContent();

  useLayoutEffect(() => {
    (async () => {
      if (id) {
        setIsLoading(true);
        await dispatch(
          contentAsyncActions.getContentDetail({ id: Number(id) })
        ).finally(() => setIsLoading(false));
      }
    })();

    return () => {
      dispatch(contentActions.resetContentDetail());
      resetEpisodeList();
    };
  }, [dispatch, id, resetEpisodeList]);

  return (
    <>
      <AppLoading open={isLoading} className="backdrop-brightness-50" />
      <div className="container max-w-6xl1 mx-auto lg:px-5 lg:pt-[30px] lg:pb-10 md:pb-[60px]">
        <div className="flex flex-col items-center lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <EpisodeInfo />
          <EpisodeList />
        </div>
      </div>
    </>
  );
};

export default ComicDetail;
