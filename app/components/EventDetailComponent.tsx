import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import eventApi from "../services/query/endpoints/event";
import { EEventPartnerSite, EEventStatus, TEvent } from "../classes/Event";
import cn from "classnames";
import moment from "moment";
import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";
import { UsersIcon } from "./icons/UsersIcon";
import { formatIntBalance } from "../utils/format";
import { Button } from "./bases/Button";
import { BigNumber } from "bignumber.js";
import Image from "next/image";
import { useAppSelector } from "../hooks/common";
import { BookIcon } from "./icons/BookIcon";
import { capitalFirstLetter } from "./ComicsComponent";
import NotFoundData from "./NotFoundData";
import { MENU_CODE } from "../constants/route";
import { EUserSyncStatus } from "../classes/User";
import { linkConnectToToomics } from "../constants/key";

const EventDetailComponent = () => {
  const [getEvent, { isFetching }] = eventApi.useLazyGetEventQuery();
  const [joinEvent] = eventApi.useJoinEventMutation();
  const router = useRouter();
  const id = router.query.id;
  const cloudfront = process.env.NEXT_PUBLIC_CLOUDFRONT_URL;
  const [eventData, setEventData] = useState<any>({});
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const { myProfile } = useAppSelector((state) => state.profile);
  const { userProfile } = myProfile;

  const isNotConnectedToToomics =
    userProfile?.syncStatus === EUserSyncStatus.NONE ||
    (userProfile?.syncStatus == EUserSyncStatus.PENDING &&
      userProfile.userToomics?.directionFrom === "toothree" &&
      !userProfile.userToomics.userToomicsId);

  const countdownToStartTime = (startTime: string) => {
    const start = moment(startTime);
    const now = moment();
    const duration = moment.duration(start.diff(now));

    if (duration.asSeconds() <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: duration.days(),
      hours: duration.hours(),
      minutes: duration.minutes(),
      seconds: duration.seconds(),
    };
  };

  const countdownToEndTime = (endTime: string) => {
    const end = moment(endTime);
    const now = moment();
    const duration = moment.duration(end.diff(now));

    if (duration.asSeconds() <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: duration.days(),
      hours: duration.hours(),
      minutes: duration.minutes(),
      seconds: duration.seconds(),
    };
  };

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

  const handleGoToEvent = async () => {
    const url =
      eventData.partnerSite === EEventPartnerSite.TOOTHREE
        ? new URL(eventData.link)
        : isNotConnectedToToomics
          ? new URL(linkConnectToToomics as string)
          : new URL(eventData.link);

    url.searchParams.append("pid", "flickrz");
    url.searchParams.append("relationUuid", userProfile?.userToomics?.relationUuid || "");
    url.searchParams.append("userSightnId", userProfile?.id.toString() || "");

    window.open(url.href, "_blank");
    await joinEvent({ id: Number(id) });
  };

  useEffect(() => {
    if (intervalId) {
      clearInterval(intervalId);
    }
    getEvent({ id: Number(id) }).then((res: any) => {
      setEventData(res?.data?.data as TEvent);
    });
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [id]);

  useEffect(() => {
    if (intervalId) {
      clearInterval(intervalId);
    }
    if (!eventData) return;

    if (
      eventData.status === EEventStatus.UPCOMING &&
      moment(eventData.startDate).isAfter(moment())
    ) {
      let interval = setInterval(() => {
        setTime(countdownToStartTime(eventData.startDate));
      }, 1000);
      setIntervalId(interval);
    }

    if (eventData.status === EEventStatus.ONGOING && moment(eventData.endDate).isAfter(moment())) {
      let interval = setInterval(() => {
        setTime(countdownToEndTime(eventData.endDate));
      }, 1000);
      setIntervalId(interval);
    }
  }, [eventData]);

  useEffect(() => {
    if (time.days === 0 && time.hours === 0 && time.minutes === 0 && time.seconds === 0) {
      if (intervalId) {
        clearInterval(intervalId);
      }
      if (eventData.status === EEventStatus.UPCOMING) {
        setTimeout(() => {
          getEvent({ id: Number(id) }).then((res: any) => {
            if (!res.data || res?.data?.data.status === EEventStatus.ENDED) {
              router.push("/events");
              return;
            }
            setEventData(res?.data?.data as TEvent);
          });
        }, 5000);
      }
      if (eventData.status === EEventStatus.ONGOING) {
        setTimeout(() => {
          router.push("/events");
        }, 5000);
      }
    }
  }, [time]);

  const renderBody = useCallback(() => {
    if (isFetching) {
      return (
        <div className="flex flex-col flex-grow justify-center items-center h-[80vh] mt-10 lg:mt-0">
          <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        </div>
      );
    }

    if (!eventData) {
      return <NotFoundData title="The Event does not exist" pageType={MENU_CODE.EVENTS} />;
    }

    return (
      <div className="container max-w-7xl mx-auto p-0 md:px-8 md:pb-8 2xl:px-10 lg:pt-[30px] lg:pb-[60px]">
        <div className="grid grid-cols-1 gap-[10px] lg:grid-cols-2 lg:gap-[60px]">
          <div className="relative h-fit">
            <img
              src={eventData.imageUrl}
              alt={eventData.name}
              loading="lazy"
              className="w-full h-[332px] max-h-[532px] lg:h-auto lg:rounded-[30px] object-cover"
            />
            {eventData.thisUserCompleted && (
              <div className="absolute top-0 left-0 w-full h-full bg-white/30 dark:bg-black/30 backdrop-blur-[1.5px] flex items-center justify-center">
                <div className="w-[224px] h-[67px] sm:w-[360px] sm:h-[108px] transform rotate-[-20deg]">
                  <Image
                    src={`${cloudfront}/images/completed-event.png`}
                    layout="fill"
                    alt="eyes"
                  />
                </div>
              </div>
            )}
            {!eventData.thisUserCompleted && eventData.status === EEventStatus.ENDED && (
              <div className="absolute top-0 left-0 w-full h-full bg-white/30 dark:bg-black/30 backdrop-blur-[1.5px] flex items-center justify-center">
                <div className="w-[224px] h-[67px] sm:w-[360px] sm:h-[108px] transform rotate-[-20deg]">
                  <Image src={`${cloudfront}/images/ended-event.png`} layout="fill" alt="eyes" />
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-[30px] lg:gap-[50px] px-5 py-[25px] lg:p-0 bg-white dark:bg-[#232323] lg:!bg-transparent">
            <div className="flex flex-col">
              <div className="text-[35px] leading-[45.5px] text-black/90 font-bold dark:text-white/90 line-clamp-2 text-ellipsis min-h-[52px] mb-[5px]">
                {eventData.name}
              </div>
              <div className="flex gap-[10px] mt-[15px]">
                <span
                  className={cn(
                    "capitalize text-[14px] leading-[14px] font-semibold px-[15px] py-1 rounded-[999px] text-white",
                    {
                      "bg-secondary-3": eventData.status === EEventStatus.UPCOMING,
                      "bg-[#EE312F]": eventData.status === EEventStatus.ONGOING,
                      "text-black/70": eventData.status === EEventStatus.ENDED,
                      "bg-[#E6E6E6]": eventData.status === EEventStatus.ENDED,
                    },
                  )}
                >
                  {eventData.status}
                </span>
                <span className="text-[18px] leading-[18px] font-normal text-black/90 dark:text-white/90">
                  {moment(eventData.startDate).format("MM.DD.YYYY")}~
                  {moment(eventData.endDate).format("MM.DD.YYYY")}
                </span>
              </div>
              <div className="flex items-center gap-[10px] mt-[10px]">
                <span className="text-[14px] leading-[14px] font-semibold px-[15px] py-1 rounded-[999px] text-white bg-[#9F72FF]">
                  Rewards
                </span>
                <span className="text-[18px] leading-[18px] font-normal text-black/90 dark:text-white/90">
                  {formatIntBalance(eventData.amount)} {eventData.token === "1" ? "FLKZ" : "EP"}
                </span>
                {eventData.token === "1" && (
                  <div className="h-[18px] w-6">
                    <SGTIcon />
                  </div>
                )}
                {eventData.token === "0" && (
                  <div className="h-[18px] w-6">
                    <SRTIcon />
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-[30px]">
              <div>
                <div className="text-[16px] leading-[16px] font-medium text-black/90 dark:text-white/90">
                  {eventData.status === EEventStatus.UPCOMING
                    ? " Starts in"
                    : eventData.status === EEventStatus.ONGOING
                      ? " Ends in"
                      : "Ended"}
                </div>
                <div className="mt-[10px] flex gap-[10px]">
                  <div className="flex flex-col justify-center gap-[10px]">
                    <div className="w-[60px] h-[60px] flex items-center justify-center text-[33px] leading-[33px] font-bold text-black/90 dark:text-white/90 rounded-[5px] border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                      {time.days > 10 ? time.days : time.days.toString().padStart(2, "0")}
                    </div>
                    <div className="text-[14px] leading-[14px] font-normal text-black/50 dark:text-white/50 text-center">
                      Days
                    </div>
                  </div>
                  <div className="flex flex-col items-start text-[33px] text-black/30 dark:text-white/30">
                    <span className="min-h-[60px]">:</span>
                  </div>
                  <div className="flex flex-col justify-center gap-[10px]">
                    <div className="w-[60px] h-[60px] flex items-center justify-center text-[33px] leading-[33px] font-bold text-black/90 dark:text-white/90 rounded-[5px] border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                      {time.hours > 10 ? time.hours : time.hours.toString().padStart(2, "0")}
                    </div>
                    <div className="text-[14px] leading-[14px] font-normal text-black/50 dark:text-white/50 text-center">
                      Hours
                    </div>
                  </div>
                  <div className="flex flex-col items-start text-[33px] text-black/30 dark:text-white/30">
                    <span className="min-h-[60px]">:</span>
                  </div>
                  <div className="flex flex-col justify-center gap-[10px]">
                    <div className="w-[60px] h-[60px] flex items-center justify-center text-[33px] leading-[33px] font-bold text-black/90 dark:text-white/90 rounded-[5px] border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                      {time.minutes > 10 ? time.minutes : time.minutes.toString().padStart(2, "0")}
                    </div>
                    <div className="text-[14px] leading-[14px] font-normal text-black/50 dark:text-white/50 text-center">
                      Minutes
                    </div>
                  </div>
                  <div className="flex flex-col items-start text-[33px] text-black/30 dark:text-white/30">
                    <span className="min-h-[60px]">:</span>
                  </div>
                  <div className="flex flex-col justify-center gap-[10px]">
                    <div className="w-[60px] h-[60px] flex items-center justify-center text-[33px] leading-[33px] font-bold text-black/90 dark:text-white/90 rounded-[5px] border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                      {time.seconds > 10 ? time.seconds : time.seconds.toString().padStart(2, "0")}
                    </div>
                    <div className="text-[14px] leading-[14px] font-normal text-black/50 dark:text-white/50 text-center">
                      Seconds
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 sm:gap-6">
                <div>
                  <div className="text-[16px] leading-[16px] font-medium text-black/90 dark:text-white/90">
                    {eventData.limitType === "user" ? "Total Participants" : "Total Reward Pool"}
                  </div>
                  <div className="justify-center min-w-[190px] min-h-[46px] mt-[10px] flex items-center w-fit text-[18px] leading-[18px] font-semibold text-black/90 dark:text-white/90 rounded-[5px] px-[20px] py-[10px] border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                    {eventData.limitType === "user" ? (
                      <>
                        {eventData.userQualifiedCout}
                        <span className="text-black/60 dark:text-white/60 mr-[10px]">
                          /{formatIntBalance(eventData.limitAmount)}
                        </span>
                        <div className="h-6 w-6 invert dark:invert-0">
                          <UsersIcon />
                        </div>
                      </>
                    ) : (
                      <>
                        {rewardPool(
                          eventData.userQualifiedCout,
                          eventData.amount,
                          eventData.limitAmount,
                        )}
                        <span className="text-black/60 dark:text-white/60 mr-[10px]">
                          /{formatIntBalance(eventData.limitAmount)}
                        </span>
                        {eventData.token === "1" ? "FLKZ" : "EP"}
                        {eventData.token === "1" && (
                          <div className="h-[18px] w-6 ml-[10px]">
                            <SGTIcon />
                          </div>
                        )}
                        {eventData.token === "0" && (
                          <div className="h-[18px] w-6 ml-[10px]">
                            <SRTIcon />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-[16px] leading-[16px] font-medium text-black/90 dark:text-white/90">
                    Episodes Required
                  </div>
                  <div className="min-w-[130px] min-h-[46px] mt-[10px] flex justify-center items-center w-fit text-[18px] leading-[18px] font-semibold text-black/90 dark:text-white/90 rounded-[5px] px-[20px] py-[10px] border border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]">
                    {eventData.thisUserMissionEpisode}
                    <span className="text-black/60 dark:text-white/60 mr-[10px]">
                      /{eventData.missionEpisode}
                    </span>
                    <div className="h-6 w-6 invert dark:invert-0">
                      <BookIcon />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              {eventData.thisUserCompleted && (
                <div className="flex flex-col justify-center items-center mt-[10px]">
                  <div className="flex justify-center font-semibold gap-1 w-[100%] rounded-full text-[14px] leading-[18px] text-center text-[#EE312F] bg-[#F9E0E1] px-[15px] py-[10px]">
                    <div className="flex flex-col lg:flex-row lg:gap-1">
                      <div>Event Completed.</div>
                      <div>Check your account for your reward.</div>
                    </div>
                  </div>
                  <div className="h-[0] w-[0] border-t-[15px] border-t-[#F9E0E1] border-r-[11px] border-r-transparent border-l-[11px] border-l-transparent"></div>
                </div>
              )}
              <Button
                className="w-full h-[45px] rounded-[10px] text-[16px] font-semibold bg-[#E42D25] text-white disabled:bg-[#E6E6E6] disabled:text-[#555] disabled:dark:bg-[#595B5F] disabled:dark:text-white/30 disabled:cursor-not-allowed"
                onClick={() => {
                  handleGoToEvent();
                }}
                disabled={eventData.thisUserCompleted || eventData.status !== EEventStatus.ONGOING}
              >
                {eventData.thisUserCompleted
                  ? "Completed"
                  : eventData.status === EEventStatus.UPCOMING
                    ? capitalFirstLetter(EEventStatus.UPCOMING)
                    : eventData.status === EEventStatus.ONGOING
                      ? "Go to Event"
                      : capitalFirstLetter(EEventStatus.ENDED)}
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-[10px] lg:mt-[35px] bg-white dark:bg-[#232323] lg:!bg-transparent p-5 pb-[60px] lg:p-0">
          <div className="text-[20px] leading-[20px] font-semibold mb-[15px] text-black dark:text-white">
            Event Description
          </div>
          <div
            dangerouslySetInnerHTML={{ __html: eventData.eventDetail }}
            className="text-[18px] text-black dark:text-white lg:p-10 lg:pb-[60px] lg:rounded-[15px] lg:border lg:border-black/[0.05] lg:bg-black/[0.03] dark:lg:border-white-[0.05] dark:lg:bg-white/[0.03] ck-content"
          ></div>
        </div>
      </div>
    );
  }, [isFetching, eventData, time]);

  return <>{renderBody()}</>;
};

export default EventDetailComponent;
