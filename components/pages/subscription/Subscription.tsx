"use client";

import Pickyourplan3x from "@/public/images/pickyourplan3x.png";
import TPick from "@/public/images/T-Pick.png";
import TYour from "@/public/images/T-Your.png";
import TPlan from "@/public/images/T-Plan.png";
import Star1Icon from "@/public/icons/Star1.svg";
import Star3Icon from "@/public/icons/Star3.svg";
import StarLargeIcon from "@/public/icons/StarLarge.svg";

import Image from "next/image";
import SubscriptionItem, { ISubscriptionItemProps } from "./SubscriptionItem";
import useSubscription from "@/hooks/useSubscription";
import classNames from "classnames";
import { useLayoutEffect } from "react";
import { useTranslations } from "next-intl";

const Subscription = () => {
  const { subscriptionPlansData, getAllSubscription } = useSubscription();
  const t = useTranslations("common");
  const list = subscriptionPlansData
    .sort((a, b) => a.durationDays - b.durationDays)
    .map((i) => ({
      ...i,
      periodType: i.durationDays < 30 ? "D" : "M",
      period: i.durationDays < 30 ? i.durationDays : i.durationDays / 30,
      descriptionList: i.description.split("\n"),
      isPopular: i.durationDays === 90 || i.isPopular, // Set popular for 3 months (90 days)
      isThreeMonths: i.name === "3 Months", // Add flag for 3 months
    })) as ISubscriptionItemProps[];

  useLayoutEffect(() => {
    getAllSubscription();
  }, [getAllSubscription]);

  return (
    <div className="min-h-screen bg-primary2 text-white">
      <div className="container max-w-6xl1 px-5 pt-[30px] mx-auto min-h-screen flex flex-col justify-around">
        <div className="pt-10 sm:pt-[100px] pb-[30px] sm:pb-[50px] relative flex items-center justify-center">
          <Star1Icon className="absolute right-[20%] -top-[10%] rotate-[58deg]" />
          <Star3Icon className="absolute left-[0%] -top-[10%] rotate-[58deg]" />
          <StarLargeIcon className="absolute right-[8%] top-[20%] rotate-[8deg]" />
          <div className="w-full lg:max-w-[738px] flex flex-col items-center justify-center mx-auto px-10 gap-5 z-[1]">
            <div className="md:hidden flex flex-col items-center gap-[5px] w-full max-w-full md:max-w-[50%] px-0 xs:px-16">
              <Image
                src={TPick.src}
                alt=""
                width={TPick.width}
                height={TPick.height}
              />
              <Image
                src={TYour.src}
                alt=""
                width={TYour.width}
                height={TYour.height}
              />
              <Image
                src={TPlan.src}
                alt=""
                width={TPlan.width}
                height={TPlan.height}
              />
            </div>
            <Image
              src={Pickyourplan3x.src}
              alt=""
              width={Pickyourplan3x.width}
              height={Pickyourplan3x.height}
              className="hidden md:block"
            />
            <h2 className="max-sm:text-lg font-bold text-center">
              {t("subscription.note")}
            </h2>
          </div>
        </div>
        <div className="">
          <div
            className={classNames(
              "p-5 sm:p-10 flex flex-col gap-2.5 text-center",
              {
                hidden: !list?.length,
              }
            )}
          >
            <div className="text-[24px] sm:text-[40px] leading-[28px] sm:leading-[34px] font-extrabold">
              {t("subscription.title")}
            </div>
            <span className="text-tiny leading-[130%] sm:text-sm sm:leading-5 font-medium text-neutral-gray8/60">
              {t("subscription.note1")}
            </span>
          </div>
          <div
            className={classNames(
              "px-5 pt-0 sm:pt-[30px] pb-5 md:pb-10 flex flex-row justify-start flex-wrap gap-x-[30px] gap-y-5",
              {
                hidden: !list?.length,
                "justify-center!": list?.length < 4,
              }
            )}
          >
            {list?.map((i) => (
              <SubscriptionItem
                key={i.id}
                {...i}
                className="w-full md:w-[calc(100%/2-20px)] lg:w-[calc(100%/3-20px)]"
                isPopular={i.isPopular}
              />
            ))}
          </div>
          <div className="px-5 pt-5 pb-[100px]">
            <div className="bg-tertiary/8 text-white/40 p-[30px] rounded-[20px]">
              <ul className="list-disc list-inside">
                <li className="flex items-start gap-2 text-sm leading-5">
                  <span className="text-white/40">•</span>
                  {t("subscription.note2")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5">
                  <span className="text-white/40">•</span>
                  {t("subscription.note3")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5">
                  <span className="text-white/40">•</span>
                  {t("subscription.note4")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note5")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note6")}
                </li>
                <li className="flex items-start gap-2 text-sm leading-5 whitespace-pre-line">
                  <span className="text-white/40">•</span>
                  {t("subscription.note7")}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
