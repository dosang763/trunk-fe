"use client";

import SiteBasicIcon from "@/public/icons/logo-trunk.svg";
import NextSliderIcon from "@/public/icons/next-slider.svg";
import MenuListIcon from "@/public/icons/menu-list.svg";
import ChevronLeft24Icon from "@/public/icons/chevron-left24.svg";

import AppButton from "@/components/base/AppButton";
import classNames from "classnames";
import { useLayoutEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import {
  contentActions,
  contentAsyncActions,
} from "@/stores/content/contentSlice";
import Link from "next/link";
import EpisodeDetailImages from "./EpisodeDetailImages";
import AppLoading from "@/components/common/AppLoading";
import { BACKGROUND_COLOR, PAYMENT_TYPE } from "@/constants/enum";
import { contentWatchedActions } from "@/stores/content/contentWatchedSlice";
import { useRouter } from "next/navigation";

interface ReadEpisodeProps {
  id: string;
  idContent?: string;
}
const ReadEpisode = ({ id, idContent }: ReadEpisodeProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isHiddenHeaderFooter, setIsHiddenHeaderFooter] = useState(false);
  const dispatch = useAppDispatch();
  const { episodeDetail, contentDetail, episodes } = useAppSelector(
    (state) => state.content
  );
  const content = contentDetail?.content;
  const isBGWhite = episodeDetail?.bgColor === BACKGROUND_COLOR.WHITE;
  const episodeCurrentIndex = episodes.findIndex((i) => i.isRead);

  useLayoutEffect(() => {
    (async () => {
      if (id && idContent) {
        setIsLoading(true);
        await Promise.all([
          dispatch(contentAsyncActions.getEpisodeDetail({ id: Number(id) })),
          dispatch(
            contentAsyncActions.getContentDetail({ id: Number(idContent) })
          ),
        ]);
        dispatch(contentActions.setIsReadEpisode(Number(id)));
        setIsLoading(false);
        //if not access > redirect to comic detail
      }
    })();
  }, [dispatch, id, idContent]);
  useLayoutEffect(() => {
    const handleScroll = () => {
      // setIsHiddenHeaderFooter(true);
      const bottom =
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight;
      // const top = window.pageYOffset === 0;
      if (bottom) {
        // console.log(bottom, top);
        setIsHiddenHeaderFooter(false);
      }
      // handleCompleteR2e(true);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useLayoutEffect(() => {
    return () => {
      dispatch(contentActions.resetEpisodeDetail());
    };
  }, [dispatch]);
  useLayoutEffect(() => {
    if (id && idContent && contentDetail) {
      //Save episode id to local storage
      dispatch(
        contentWatchedActions.setSingleContent({
          contentId: Number(idContent),
          episodeId: Number(id),
          contentInfo: {
            id: contentDetail.content.id,
            title: contentDetail.content.title,
            imagePc: contentDetail.content.imagePc,
          },
        })
      );
    }
  }, [contentDetail, dispatch, id, idContent]);

  const onHandleBackList = () => {
    router.push(`/episode/${contentDetail?.content.id}`);
  };
  const onHandlePrev = () => {
    const episodePrev =
      episodeCurrentIndex > -1 && episodes[episodeCurrentIndex - 1];
    if (episodePrev && episodePrev?.paymentType === PAYMENT_TYPE.FREE)
      router.push(`${episodePrev.id}?id=${contentDetail?.content.id}`);
  };
  const onHandleNext = () => {
    const episodeNext = episodes[episodeCurrentIndex + 1];
    if (episodeNext && episodeNext?.paymentType === PAYMENT_TYPE.FREE)
      router.push(`${episodeNext.id}?id=${contentDetail?.content.id}`);
  };

  return (
    <>
      <AppLoading open={isLoading} className="backdrop-brightness-50" />
      <div
        className={classNames(
          "relative mx-auto w-full min-h-screen h-fit",
          "flex flex-col justify-start items-stretch",
          {
            "bg-white": isBGWhite,
            "bg-black": !isBGWhite,
          }
        )}
      >
        <div
          className={`fixed top-0 left-0 right-0 transition-transform duration-300 flex items-center bg-[rgba(47,47,47,1)] h-[69px] w-full transform ${
            isHiddenHeaderFooter && "-translate-y-full"
          }`}
        >
          <div className="flex container max-w-7xl mx-auto px-[20px] 2xl:px-10 items-center">
            <Link href="/" passHref>
              <div className="relative hidden lg:block">
                <SiteBasicIcon className="text-white" />
              </div>
            </Link>
            <div className="flex flex-col lg:flex-row lg:items-center lg:ml-[30px]">
              <ChevronLeft24Icon className="text-white" />
              <div className="ml-[15px] text-white">{content?.title}</div>
              <div
                className={classNames(
                  "h-[20%] min-h-[1em] w-px border-t-0 bg-neutral-gray8/16 mx-2.5"
                )}
              />
              <div className="text-neutral-gray8/60">
                Episode{" "}
                {episodeDetail?.episodeNumber ?? episodeDetail?.episodeString}
              </div>
            </div>
          </div>
        </div>
        <EpisodeDetailImages
          contentDetail={contentDetail}
          episodeDetail={episodeDetail}
          setIsHiddenHeaderFooter={setIsHiddenHeaderFooter}
        />

        <div
          className={`fixed bottom-0 left-0 right-0 transition-transform duration-300 text-white flex justify-center items-center gap-2 bg-[rgba(47,47,47,1)] h-[44px] lg:h-[66px] w-full transform ${
            isHiddenHeaderFooter && "translate-y-full"
          }`}
        >
          <AppButton
            variant="custom"
            className="px-3.5 py-2 gap-1 hover:text-primary leading-[21px]"
            onClick={onHandlePrev}
          >
            <NextSliderIcon className="rotate-180" />
            Previous
          </AppButton>
          <div
            className={classNames(
              "relative top-1/2 -translate-y-1/2 h-[20%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray8/16"
            )}
          />
          <AppButton
            variant="custom"
            className="px-3.5 py-2 gap-1 hover:text-primary leading-[21px]"
            onClick={onHandleBackList}
          >
            <MenuListIcon />
            List
          </AppButton>
          <div
            className={classNames(
              "relative top-1/2 -translate-y-1/2 h-[20%] min-h-[1em] w-px self-stretch border-t-0 bg-neutral-gray8/16"
            )}
          />
          <AppButton
            variant="custom"
            className="px-3.5 py-2 gap-1 hover:text-primary leading-[21px]"
            onClick={onHandleNext}
          >
            Next
            <NextSliderIcon />
          </AppButton>
        </div>
      </div>
    </>
  );
};

export default ReadEpisode;
