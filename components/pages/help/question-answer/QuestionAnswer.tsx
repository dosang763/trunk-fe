"use client";

import AppAccordion from "@/components/base/AppAccordion";
import CategoryTabs from "@/components/common/CategoryTabs";
import { useState } from "react";
import SubmitForm from "./SubmitForm";
import { QAA_TYPE } from "@/constants/enum";

const text =
  "Welcome to TOO3.\n\nTOO3 is a Web3 Digital Contents Platform.\n" +
  "Starting with comics on this Web3 platform, TOO3 offers the opportunity to enjoy a variety of digital contents such as e-books, music, and videos in a web3 environment while earning rewards. \n\n" +
  "Additionally, TOO3 provides a user-friendly UI and UX, creating a familiar environment for both users accustomed to Web3 and those familiar with Web2 content. \n\n" +
  "Currently, TOO3's first category of contents, comics, is available through a partnership with a global webtoon platform that has 75 million users worldwide. We will continue to offer enjoyment by partnering with various genres of Digital Contents Platforms. \n\n" +
  "We hope you truly enjoy your time spent while earning lots of rewards at TOO3.Let's Enjoy and Earn. \n\n Thank you.";
const listTab = [
  {
    id: 1,
    label: "Submit a Request",
    dot: false,
  },
  {
    id: 2,
    label: "My Previous Queries",
    dot: true,
  },
];
const QuestionAnswer = () => {
  const [tab, setTab] = useState(listTab[0].id);
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2">1:1 Q&A</h1>
      <CategoryTabs tabSelected={tab} listTab={listTab} onTabChange={setTab} />
      {tab === listTab[0].id && <SubmitForm />}
      {tab === listTab[1].id && (
        <AppAccordion
          list={[
            {
              id: 1,
              title: "Title",
              content: "Content",
              status: QAA_TYPE.WAITING,
              time: "2023-05-01",
            },
            {
              id: 2,
              title: "Title",
              content: text,
              status: QAA_TYPE.COMPLETION,
              time: "2023-05-01",
              replies: [
                {
                  id: 1,
                  content:
                    "Welcome to TOO3.\n\n" +
                    "TOO3 is a Web3 Digital Contents Platform. Starting with comics on this Web3 platform, TOO3 offers the opportunity to enjoy a variety of digital contents such as e-books, music, and videos in a web3 environment while earning rewards.",
                },
              ],
            },
          ]}
        />
      )}
    </div>
  );
};

export default QuestionAnswer;
