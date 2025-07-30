"use client";
import Fire26Icon from "@/public/icons/fire26.svg";

import AppPagination from "@/components/common/AppPagination";
import { useState } from "react";
import AppButton from "@/components/base/AppButton";

const list = [1, 2, 3];

const Notifications = () => {
  const [isViewDetail, setIsViewDetail] = useState(false);
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2">Notifications</h1>
      {!isViewDetail && (
        <NotificationsTable setIsViewDetail={setIsViewDetail} />
      )}
      {isViewDetail && (
        <>
          <NotificationsDetail />
          <AppButton
            className="w-[85px]! ml-auto"
            size="s"
            color="tertiary"
            variant="outlined"
            onClick={() => setIsViewDetail(false)}
          >
            List
          </AppButton>
        </>
      )}
    </div>
  );
};

export default Notifications;

const NotificationsTable = ({
  setIsViewDetail,
}: {
  setIsViewDetail: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <>
      <div className="flex flex-col gap-2">
        {list.map((i) => (
          <div
            key={i}
            className="flex flex-row items-center justify-between gap-[30px] rounded-lg border border-secondary/18 bg-white p-5"
            onClick={() => setIsViewDetail(true)}
          >
            <div className="font-bold text-huge w-[26px] text-center">
              <Fire26Icon />
            </div>
            <div className="flex-1 font-medium text-base">
              Introduction to TRUNK
            </div>
            <div className="text-tiny leading-[130%] text-secondary/60 font-medium">
              2 months ago, Updated
            </div>
          </div>
        ))}
      </div>
      <AppPagination count={50} defaultPage={1} className="justify-center " />
    </>
  );
};
const NotificationsDetail = () => {
  const text =
    "Welcome to TOO3.\n\nTOO3 is a Web3 Digital Contents Platform.\n" +
    "Starting with comics on this Web3 platform, TOO3 offers the opportunity to enjoy a variety of digital contents such as e-books, music, and videos in a web3 environment while earning rewards. \n\n" +
    "Additionally, TOO3 provides a user-friendly UI and UX, creating a familiar environment for both users accustomed to Web3 and those familiar with Web2 content. \n\n" +
    "Currently, TOO3's first category of contents, comics, is available through a partnership with a global webtoon platform that has 75 million users worldwide. We will continue to offer enjoyment by partnering with various genres of Digital Contents Platforms. \n\n" +
    "We hope you truly enjoy your time spent while earning lots of rewards at TOO3.Let's Enjoy and Earn. \n\n Thank you.";
  return (
    <div className="rounded-lg border border-secondary/18">
      <div className="px-10 pt-10 pb-5">
        <h2 className="font-bold text-primary2">
          New Premium plan subscription option launching on February 11, 2025
        </h2>
        <div className="text-tiny leading-[130%] text-secondary/60 font-medium mt-2.5">
          2 months ago, Updated
        </div>
      </div>
      <div className="bg-tertiary/8 px-10 pt-10 pb-[60px]">
        <span className="font-medium text-base text-secondary/60 -tracking-wider whitespace-pre-line">
          {text}
        </span>
      </div>
    </div>
  );
};
