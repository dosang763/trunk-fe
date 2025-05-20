import cn from "classnames";
import Image from "next/image";
import { useCallback, useContext, useEffect, useState } from "react";
import { TErrorAPI } from "../classes/API";
import { TGiftBox } from "../classes/GiftBox";
import { ETimeType } from "../classes/nft";
import AppContext from "../contexts/AppContext";
import { nftActions } from "../features/marketplace/nftSlice";
import { modalSliceActions } from "../features/modal/modal";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import giftBoxApi from "../services/query/endpoints/giftBox";
import { getTokenName } from "../utils/common";
import { formatIntBalance, formatTimeCount } from "../utils/format";
import { getContentToastMsgError } from "../utils/validate";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";
import ClockIcon from "./icons/ClockIcon";
import QuestionIcon from "./icons/QuestionIcon";

type Props = {
  className?: string;
  giftBoxData?: TGiftBox;
  inGiftBoxModal?: boolean;
};

const GiftBoxItem = ({ className, giftBoxData, inGiftBoxModal }: Props) => {
  const [unlockTime, setUnlockTime] = useState(0);
  const { theme } = useAppSelector((state) => state.accessibility);
  const [handleUnlockGiftBox, { isError, error }] = giftBoxApi.useUnlockGiftBoxMutation();
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  useEffect(() => {
    if (!giftBoxData?.finishUnlockAt) return;

    const intervalTime = setInterval(() => {
      const expired = Number(giftBoxData.finishUnlockAt) - Date.now();
      if (expired < 0) {
        dispatch(nftActions.setTimeStamp());
        clearInterval(intervalTime);
        return setUnlockTime(0);
      }
      setUnlockTime(expired / 1000);
    }, 1000);

    return () => {
      clearInterval(intervalTime);
    };
  }, [giftBoxData?.finishUnlockAt, dispatch]);

  const handleClickUnlockGiftBoxBtn = useCallback(() => {
    if (!giftBoxData?.id) return;
    handleUnlockGiftBox(giftBoxData.id);
  }, [giftBoxData?.id, handleUnlockGiftBox]);

  const handleClickOpenGiftBoxModal = useCallback(() => {
    if (!giftBoxData) return;
    if (inGiftBoxModal) {
      dispatch(
        modalSliceActions.switchTo({
          type: "popup/open-gift-box",
          propsState: giftBoxData,
        }),
      );
      return;
    }
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/open-gift-box",
        propsState: giftBoxData,
      }),
    );
  }, [dispatch, giftBoxData, inGiftBoxModal]);

  useEffect(() => {
    if (isError) {
      const { title, description } = getContentToastMsgError((error as TErrorAPI).data.type);
      dispatch(
        toastMessageActions.addToastMessage({
          title,
          description,
          type: "danger",
        }),
      );
    }
  }, [isError, error, dispatch]);

  const renderContent = useCallback(() => {
    if (!giftBoxData) return;
    switch (giftBoxData.status) {
      case "lock":
        return (
          <>
            <div className="mt-7 text-h7 font-semibold dark:text-white">
              {`${lang["comp/unlock-in"]} ${Math.floor(giftBoxData.openingTime)} ${
                giftBoxData.openingTimeType === ETimeType.SECOND
                  ? Math.floor(giftBoxData.openingTime) === 1
                    ? `${lang["comp/second"]}`
                    : `${lang["comp/seconds"]}`
                  : Math.floor(giftBoxData.openingTime) === 1
                    ? `${lang["comp/minute"]}`
                    : `${lang["comp/minutes"]}`
              }`}
            </div>
            <div className="mt-2 flex items-center">
              <ClockIcon />
              <div className="ml-1 text-h9 text-black/50 dark:text-[#898989]">
                {formatTimeCount(
                  giftBoxData.openingTimeType === ETimeType.SECOND
                    ? giftBoxData.openingTime
                    : giftBoxData.openingTime * 60,
                )}
              </div>
            </div>
            <Button
              className="mt-5 contained-secondary w-full"
              onClick={handleClickUnlockGiftBoxBtn}
            >
              {lang["button/unlock"]}
            </Button>
          </>
        );
      case "unlock":
        return (
          <>
            <div className="mt-7 text-h7 font-semibold dark:text-white">
              {lang["comp/unlocking"]}
            </div>
            <div className="mt-2 flex items-center">
              <ClockIcon />
              <div className="ml-1 text-h9 text-black/50 dark:text-[#898989]">
                {unlockTime ? formatTimeCount(unlockTime) : ""}
              </div>
            </div>
          </>
        );

      case "unlocked": {
        return (
          <>
            <div className="mt-7 text-h7 font-semibold dark:text-white">
              {lang["comp/ready-to-open"]}
            </div>
            <div className="mt-2 flex items-center h-[18px]"></div>
            <Button className="mt-5 contained-primary w-full" onClick={handleClickOpenGiftBoxModal}>
              {`${lang["comp/open"]} (${formatIntBalance(
                giftBoxData.openingCost,
              )} ${getTokenName(giftBoxData.costToken)})`}
            </Button>
          </>
        );
      }

      default:
        break;
    }
  }, [giftBoxData, handleClickOpenGiftBoxModal, handleClickUnlockGiftBoxBtn, lang, unlockTime]);

  return (
    <Panel
      className={cn(
        "rounded-xl px-5 pt-9 pb-8 flex flex-col items-center h-[345px] w-full",
        {
          "bg-no-repeat bg-center": giftBoxData,
        },
        className,
      )}
      style={{
        backgroundImage: giftBoxData
          ? theme === "light"
            ? `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/unicon-gift.png)`
            : `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/unicon-gift-dark.png)`
          : "unset",
      }}
    >
      {giftBoxData ? (
        <>
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/ezgif.com-gif-maker.png`}
            alt=""
            width="165px"
            height="155px"
          />
          {renderContent()}
        </>
      ) : (
        <>
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/gift-box-2.png`}
            alt=""
            width="165px"
            height="155px"
          />
          <QuestionIcon className="mt-7 fill-black dark:fill-[#898989]" />
          <div className="mt-5 text-h9 text-black/50 dark:text-[#898989]">
            {lang["comp/empty-slot"]}
          </div>
        </>
      )}
    </Panel>
  );
};

export default GiftBoxItem;
