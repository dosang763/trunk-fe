"use client";

import { useAppSelector } from "@/stores/hook";
import { useCallback } from "react";

const UseRecentlyContentRead = () => {
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const getReadTime = useCallback(
    (id: number) => {
      const info = contentWatchedView[id];
      return info?.idsEpisodeRead && info?.idsEpisodeRead.length;
    },
    [contentWatchedView]
  );

  return {
    getReadTime,
  };
};

export default UseRecentlyContentRead;
