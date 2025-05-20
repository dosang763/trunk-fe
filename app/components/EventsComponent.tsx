import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/router";
import { useAppDispatch } from "../hooks/common";
import eventApi from "../services/query/endpoints/event";
import cn from "classnames";
import Image from "next/image";

import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";
import { EEventLimitType, EEventStatus, TEvent, TStaticsThisUserEvent } from "../classes/Event";
import { formatIntBalance } from "../utils/format";
import moment from "moment";
import { BigNumber } from "bignumber.js";
import { capitalizeFirstLetter } from "../utils/common";
import SelectBox from "./bases/SelectBox";
import { EToken_Type } from "../classes/User";

const EventsComponent = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const cloudfront = process.env.NEXT_PUBLIC_CLOUDFRONT_URL;

  const [getEvents, { isFetching }] = eventApi.useLazyGetEventsQuery();
  const [getStaticsThisUser] = eventApi.useLazyGetStaticsThisUserQuery();

  const [eventList, setEventList] = useState<TEvent[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPages] = useState(1);
  const [status, setStatus] = useState("all");
  const [dataStaticsThisUser, setDataStaticsThisUser] = useState<TStaticsThisUserEvent>({} as any);

  const statusOptions = [
    {
      label: "All",
      value: "all",
    },
    {
      label: capitalizeFirstLetter(EEventStatus.UPCOMING),
      value: EEventStatus.UPCOMING,
    },
    {
      label: capitalizeFirstLetter(EEventStatus.ONGOING),
      value: EEventStatus.ONGOING,
    },
    {
      label: capitalizeFirstLetter(EEventStatus.ENDED),
      value: EEventStatus.ENDED,
    },
  ];

  const limit = 20;

  const handleGetEvents = (page: number, limit: number, status: string, name?: string) => {
    getEvents({
      page,
      limit,
      status,
      name,
    }).then((res: any) => {
      if (res.data) {
        setEventList(res?.data?.data as TEvent[]);
        setTotal(res.data.total);
        const totalPage = Math.ceil(res.data.total / limit);
        setTotalPages(totalPage);
      }
    });
  };

  const handleGetStaticsThisUser = () => {
    getStaticsThisUser({}).then((res: any) => {
      if (res.data) {
        setDataStaticsThisUser(res?.data?.data as TStaticsThisUserEvent);
      }
    });
  };

  useEffect(() => {
    handleGetStaticsThisUser();
  }, []);

  useEffect(() => {
    handleGetEvents(page, limit, status);
  }, [status]);

  const rewardPool = (userQualifiedCout: number, amount: string, limitAmount: string) => {
    const numericAmount = Number(amount);
    const numericLimitAmount = Number(limitAmount);
    if (
      new BigNumber(userQualifiedCout).multipliedBy(numericAmount).isGreaterThan(numericLimitAmount)
    ) {
      return new BigNumber(limitAmount).toString();
    }
    return new BigNumber(userQualifiedCout).multipliedBy(numericAmount).toString();
  };

  const listRef = useRef<HTMLDivElement>(null);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }

    return ref.current.getBoundingClientRect().bottom <= window.innerHeight;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (isBottom(listRef) && page < totalPage && !isFetching) {
        setPage(page + 1);
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [page, totalPage, isBottom, dispatch, isFetching]);

  useEffect(() => {
    if (page > 1) {
      getEvents({
        page,
        limit,
        status,
        name: "",
      }).then((res: any) => {
        if (res.data) {
          setEventList((prev) => [...prev, ...res?.data?.data]);
        }
      });
    }
  }, [page]);

  return (
    <div className="container max-w-7xl mx-auto px-[20px] pt-[20px] pb-10 2xl:px-10 md:pt-[30px] md:pb-[60px]">
      <div className="flex flex-col md:flex-row text-center gap-2">
        <div className="block md:hidden text-[#000] dark:text-[#fff] text-[18px] leading-[18px] font-semibold text-left mb-2">
          Events
        </div>
        <div className="flex flex-row items-center justify-center md:basis-1/3 h-[100%] bg-black/5 dark:bg-white/5 p-[20px] md:p-[34px] lg:p-[20px] rounded-[10px]">
          <div className="hidden md:block basis-1/3 text-[#000] dark:text-[#fff] text-[18px] leading-[18px] font-semibold">
            Events
          </div>
          <div className="basis-1/2 md:basis-1/3 border-r-[1px] border-black/[0.06] dark:border-white/[0.06]">
            <p className="text-black/70 dark:text-white/70 pb-2 text-[14px]">Joined</p>
            <p className="font-semibold text-[18px] leading-[18px]">
              <span className="text-[#000] dark:text-[#fff]">
                {dataStaticsThisUser.completedCount}
              </span>
              <span className="text-black/70 dark:text-white/70">
                /{dataStaticsThisUser.joinedCount}
              </span>
            </p>
          </div>
          <div className="basis-1/2 md:basis-1/3 ">
            <p className="text-black/70 dark:text-white/70 pb-2 text-[14px]">Available</p>
            <p className="font-semibold text-[18px] leading-[18px] text-[#000] dark:text-[#fff]">
              {dataStaticsThisUser.availableEventCount}
            </p>
          </div>
        </div>

        <div className="block md:hidden text-[#000] dark:text-[#fff] text-[18px] leading-[18px] font-semibold text-left mb-2">
          Rewards
        </div>
        <div className="flex flex-row items-center justify-center md:basis-2/3 h-[100%] bg-black/5 dark:bg-white/5 p-[20px] rounded-[10px]">
          <div className="hidden md:block basis-2/12 text-[#000] dark:text-[#fff] text-[18px] leading-[18px] font-semibold">
            Rewards
          </div>
          <div className="basis-1/2 md:basis-5/12 border-r-[1px] border-black/[0.06] dark:border-white/[0.06]">
            <p className="text-black/70 dark:text-white/70 pb-2 text-[14px]">Received</p>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center gap-[10px] font-semibold text-[16px] leading-[16px] text-[#000] dark:text-[#fff] pt-3 md:pt-0 sm:pl-[25px] md:pl-[25px]">
              <div className="flex">
                <div className="h-[18px] w-6">
                  <SGTIcon />
                </div>
                <span className="text-left">
                  {formatIntBalance(dataStaticsThisUser.receivedGT)} $FLKZ
                </span>
              </div>
              <div className="flex">
                <div className="h-[18px] w-6">
                  <SRTIcon />
                </div>
                <span className="text-left">
                  {formatIntBalance(dataStaticsThisUser.receivedRT)} $EP
                </span>
              </div>
            </div>
          </div>
          <div className="basis-1/2 md:basis-5/12">
            <p className="text-black/70 dark:text-white/70 pb-2 text-[14px]">Available</p>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center gap-[10px] font-semibold text-[16px] leading-[16px] text-[#000] dark:text-[#fff] pt-3 md:pt-0 pl-[12px] sm:pl-[45px] md:pl-[45px]">
              <div className="flex">
                <div className="h-[18px] w-6">
                  <SGTIcon />
                </div>
                <span className="text-left">
                  {formatIntBalance(dataStaticsThisUser.availableEventGT)} $FLKZ
                </span>
              </div>
              <div className="flex">
                <div className="h-[18px] w-6">
                  <SRTIcon />
                </div>
                <span className="text-left">
                  {formatIntBalance(dataStaticsThisUser.availableEventRT)} $EP
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-10">
        <span className="text-[16px] leading-[16px] text-black/70 dark:text-white/70">
          {formatIntBalance(total)} {total > 1 ? "results" : "result"}
        </span>
        <div>
          <SelectBox
            options={statusOptions}
            defaultValue={status}
            onChange={(e) => {
              setPage(1);
              setStatus(e as string);
            }}
            textClassName="leading-[22px] whitespace-nowrap"
            customClassName="bg-white dark:bg-[#232323] w-[177px]"
          />
        </div>
      </div>

      {total > 0 && (
        <div className="flex flex-col min-h-[calc(100vh_-_160px)] flex-1 mt-3 md:mt-[35px]">
          <div
            className={cn("grid grid-cols-[repeat(auto-fill,minmax(265px,5fr))] gap-5 lg:gap-y-12")}
            ref={listRef}
          >
            {eventList.map((event, index) => (
              <div
                key={index}
                className="flex justify-center"
                onClick={() => router.push(`/events/?id=${event.id}`)}
              >
                <div className="min-w-[328px] max-w-[335px] sm:min-w-[275px] sm:max-w-[280px] cursor-pointer rounded-[10px] overflow-hidden lg:hover:shadow-lg lg:hover:scale-[1.04] transition-all">
                  <div className="border-black/10 dark:border-white/10 bg-white dark:bg-[#232323]">
                    <div className="relative">
                      <img
                        src={event.thumbnailUrl}
                        alt={event.name}
                        loading="lazy"
                        className="rounded-t-xl h-[296px] md:h-[248px] w-full"
                      />
                      {event.thisUserCompleted && (
                        <div className="absolute top-0 left-0 w-full h-full bg-white/30 dark:bg-black/30 backdrop-blur-[1.5px] flex items-center justify-center">
                          <div className="h-[50px] w-[168px] transform rotate-[-20deg]">
                            <Image
                              src={`${cloudfront}/images/completed-event.png`}
                              layout="fill"
                              alt="eyes"
                            />
                          </div>
                        </div>
                      )}
                      {!event.thisUserCompleted && event.status === EEventStatus.ENDED && (
                        <div className="absolute top-0 left-0 w-full h-full bg-white/30 dark:bg-black/30 backdrop-blur-[1.5px] flex items-center justify-center">
                          <div className="h-[50px] w-[168px] transform rotate-[-20deg]">
                            <Image
                              src={`${cloudfront}/images/ended-event.png`}
                              layout="fill"
                              alt="eyes"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-[20px] flex flex-col gap-[10px]">
                      <div>
                        <span
                          className={cn(
                            "capitalize text-[14px] leading-[14px] font-semibold px-[15px] py-1 rounded-[999px] text-white",
                            {
                              "bg-secondary-3": event.status === EEventStatus.UPCOMING,
                              "bg-[#EE312F]": event.status === EEventStatus.ONGOING,
                              "text-black/70": event.status === EEventStatus.ENDED,
                              "bg-[#E6E6E6]": event.status === EEventStatus.ENDED,
                            },
                          )}
                        >
                          {event.status}
                        </span>
                      </div>
                      <div className="text-[20px] leading-[26px] font-semibold text-black/90 dark:text-white/90 line-clamp-2 text-ellipsis min-h-[52px] mb-[5px]">
                        {event.name}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[16px] leading-[22px] font-normal text-black/40 dark:text-white/40">
                          {event.status === EEventStatus.UPCOMING
                            ? " Starts on"
                            : event.status === EEventStatus.ONGOING
                              ? " Ends on"
                              : "Ended"}
                        </div>
                        <div className="text-[16px] leading-[16px] font-semibold text-black dark:text-white">
                          {event.status === EEventStatus.UPCOMING
                            ? moment(event.startDate).format("HH:mm, MM.DD.YYYY")
                            : moment(event.endDate).format("HH:mm, MM.DD.YYYY")}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[16px] leading-[22px] font-normal text-black/40 dark:text-white/40">
                          {event.limitType === EEventLimitType.USER
                            ? "Total Participants"
                            : "Total Reward Pool"}
                        </div>
                        <div className="text-[16px] leading-[16px] font-semibold text-black dark:text-white">
                          {event.limitType === EEventLimitType.USER
                            ? event.userQualifiedCout
                            : rewardPool(event.userQualifiedCout, event.amount, event.limitAmount)}
                          <span className="text-black/50 dark:text-white/50">
                            /{formatIntBalance(event.limitAmount)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[16px] leading-[22px] font-normal text-black/40 dark:text-white/40">
                          Episodes Required
                        </div>
                        <div className="text-[16px] leading-[16px] font-semibold text-black dark:text-white">
                          {event.thisUserMissionEpisode}
                          <span className="text-black/50 dark:text-white/50">
                            /{event.missionEpisode}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[16px] leading-[22px] font-normal text-black/40 dark:text-white/40">
                          Rewards
                        </div>
                        <div className="flex gap-1 items-center uppercase text-[16px] leading-[16px] font-semibold text-black dark:text-white">
                          {event.token === EToken_Type.GT && (
                            <div className="w-5 h-4">
                              <SGTIcon />
                            </div>
                          )}
                          {event.token === EToken_Type.RT && (
                            <div className="w-5 h-4">
                              <SRTIcon />
                            </div>
                          )}
                          <span>
                            {formatIntBalance(event.amount)}{" "}
                            {event.token === EToken_Type.GT ? "FLKZ" : "EP"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {total === 0 && !isFetching && (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh]">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
            alt="no-items"
            height="150px"
            width="150px"
          />
          <div className="text-h6 dark:text-white/30 text-black/30 mt-2">No items</div>
        </div>
      )}
      {isFetching && (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh]">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      )}
    </div>
  );
};

export default EventsComponent;
