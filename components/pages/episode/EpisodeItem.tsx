import LockWhite24Icon from "@/public/icons/lock-white24.svg";
import classNames from "classnames";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTitleTruncationStyles } from "@/utils/titleTruncation";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import IconSmile from "@/public/icons/icon-smile.svg";

interface EpisodeItemProps {
  id: number;
  imageUrl: string;
  episodeNumber: string;
  title: string;
  paidType: string;
  locked?: boolean;
  isUp?: boolean;
  className?: string;
  isRead?: boolean;
  onClick: () => void;
}

const EpisodeItem = ({
  id,
  title,
  episodeNumber,
  imageUrl,
  paidType = "FREE",
  locked,
  isUp,
  className,
  isRead,
  onClick,
}: EpisodeItemProps) => {
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(1280);

  return (
    <div
      key={id}
      className={classNames(
        "border-t border-secondary/14 dark:border-neutral-gray8/16 py-2 px-2.5 xl:px-0 flex flex-row cursor-pointer",
        {
          "bg-tertiary/8 dark:bg-tertiary/24": isRead,
        },
        {
          "py-[10px]": isMobile,
        },
        {
          "!pr-[5px]": isMobile && paidType === "Free After Log-in",
        },
        className
      )}
      onClick={() => onClick()}
    >
      <div
        className={classNames(
          "w-full relative overflow-hidden",
          isMobile
            ? "max-w-[90px] h-[54px] rounded-[4px] "
            : "max-w-[160px] h-[96px] mt-0 flex-shrink-0 rounded-[10px]"
        )}
      >
        <Image
          src={imageUrl}
          alt=""
          fill
          unoptimized
          priority
          className="w-full h-full object-cover"
        />
        {locked && (
          <div className="absolute top-0 left-0 w-full h-full bg-black/40 flex justify-center items-center">
            <LockWhite24Icon />
          </div>
        )}
        {isUp && isMobile && (
          <div className="absolute top-0 right-0 w-[26px] h-[18px] bg-red flex justify-center items-center rounded-[4px]">
            <span className="text-white text-[11px] leading-[16px] font-bold">
              {t("completed.up")}
            </span>
          </div>
        )}
      </div>
      <div className="flex justify-between items-center w-full">
        <div className="flex flex-col xl:flex-row justify-start items-start xl:items-center px-5 xl:px-0 gap-[5px] xl:gap-0">
          <div
            className={classNames(
              "px-0 xl:px-[17px] min-w-0 xl:min-w-[130px] text-center  text-primary2 font-bold dark:text-white",
              isMobile
                ? "text-[16px] leading-[22px] select-none"
                : "text-[20px] leading-[26px]"
            )}
          >
            {episodeNumber}
          </div>
          <div
            className={classNames(
              "px-0 xl:px-2.5 dark:text-white min-w-0",
              isMobile
                ? "text-[14px] leading-[20px] select-none"
                : "text-[18px] leading-[24px] w-[385px]"
            )}
            style={isMobile ? getTitleTruncationStyles(1) : undefined}
          >
            {title}
            {isUp && !isMobile && (
              <span className="uppercase text-[11px] leading-full text-white bg-primary px-[4px] py-[5px] rounded-md font-black ml-[14px]">
                {t("completed.up")}
              </span>
            )}
          </div>
        </div>
        {paidType && (
          <div
            className={classNames(
              "flex items-center xl:px-[24px] text-end text-secondary/60 dark:text-white",
              isMobile
                ? "text-[14px] leading-[20px] select-none"
                : "text-[18px] leading-[24px]"
            )}
          >
            {/* {paidType === "FREE" ? (
              t("episode.free")
            ) : paidType === "PAID" ? (
              <>{t("episode.paid")}</>
            ) : paidType === "FREE_AFTER_LOGIN" ? (
              t("episode.free-after-log-in")
            ) : (
              paidType
            )} */}
            {paidType === "Free" && (
              <span
                className={classNames(
                  isMobile
                    ? "w-[60px] text-center"
                    : "w-[110px] text-center justify-center"
                )}
              >
                {t("episode.free")}
              </span>
            )}
            {paidType === "Paid" ||
              (paidType === "VIP Only" && (
                <div
                  className={classNames(
                    isMobile && "w-[60px] flex justify-center"
                  )}
                >
                  <div
                    className={classNames(
                      "bg-primary1 flex rounded-[5px] font-extrabold text-[14px] text-primary items-center",
                      !isMobile ? "min-w-[84px]" : "",
                      isMobile
                        ? "h-[24px] w-[40px] text-center justify-center"
                        : "py-[7px] px-[10px]"
                    )}
                  >
                    {/* <IconSmile /> */}
                    {isMobile ? (
                      <span className="text-center text-[11px]">VIP</span>
                    ) : (
                      <span className="text-center">{t("episode.vip")}</span>
                    )}
                  </div>
                </div>
              ))}
            {paidType === "Free After Log-in" && (
              <div
                className={classNames(
                  "text-center",
                  isMobile
                    ? "inline-block w-[70px] leading-tight !text-center"
                    : undefined
                )}
              >
                {t("episode.free-after-log-in")}
              </div>
            )}
            {paidType === "Recently Read" && (
              <span className="w-[60px] xl:w-auto text-center">
                {t("episode.recently-read")}
              </span>
            )}
            {paidType === "Read" && (
              <span
                className={classNames(
                  isMobile
                    ? "w-[60px] text-center"
                    : "w-[110px] text-center justify-center"
                )}
              >
                {t("episode.read")}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EpisodeItem;
