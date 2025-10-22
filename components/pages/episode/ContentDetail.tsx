"use client";

import useContent from "@/hooks/useContent";
import { accessibilityActions } from "@/stores/accessibility/accessibilitySlice";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import { useAppDispatch } from "@/stores/hook";
import { useLayoutEffect } from "react";
import EpisodeInfo from "./EpisodeInfo";
import EpisodeList from "./EpisodeList";

interface ComicDetailProps {
  id: string;
}
const ComicDetail = ({ id }: ComicDetailProps) => {
  const dispatch = useAppDispatch();
  const { resetEpisodeList } = useContent();

  useLayoutEffect(() => {
    (async () => {
      if (id) {
        dispatch(accessibilityActions.setLoading(true))
        await dispatch(
          contentAsyncActions.getContentDetail({ id: Number(id) })
        ).finally(() => dispatch(accessibilityActions.setLoading(false)));
      }
    })();

    return () => {
      dispatch(contentActions.resetContentDetail());
      resetEpisodeList();
    };
  }, [dispatch, id, resetEpisodeList]);

  return (
    <>
      <div className="container max-w-6xl1 mx-auto xl:px-5 xl:pt-[30px] xl:pb-10 md:pb-[60px]">
        <div className="flex flex-col items-center xl:flex-row xl:items-start xl:justify-between xl:gap-10">
          <EpisodeInfo />
          <EpisodeList />
        </div>
      </div>
    </>
  );
};

export default ComicDetail;
