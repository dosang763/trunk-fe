"use client";

import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useLayoutEffect, useState } from "react";
import EpisodeList from "./EpisodeList";
import AppLoading from "@/components/common/AppLoading";
import EpisodeInfo from "./EpisodeInfo";

interface ComicDetailProps {
  id: string;
}
const ComicDetail = ({ id }: ComicDetailProps) => {
  const dispatch = useAppDispatch();
  const { contentDetail } = useAppSelector((state) => state.content);
  const [isLoading, setIsLoading] = useState(true);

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
    };
  }, [dispatch, id]);

  useLayoutEffect(() => {
    const comicTitle = contentDetail?.content?.title;
    document.title = comicTitle || "Trunk";
  }, [contentDetail?.content?.title]);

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
