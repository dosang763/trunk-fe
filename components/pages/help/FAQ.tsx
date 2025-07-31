"use client";

import AppAccordion from "@/components/base/AppAccordion";
import CategoryTabs from "@/components/common/CategoryTabs";

const text =
  "Welcome to TOO3.\n\nTOO3 is a Web3 Digital Contents Platform.\n" +
  "Starting with comics on this Web3 platform, TOO3 offers the opportunity to enjoy a variety of digital contents such as e-books, music, and videos in a web3 environment while earning rewards. \n\n" +
  "Additionally, TOO3 provides a user-friendly UI and UX, creating a familiar environment for both users accustomed to Web3 and those familiar with Web2 content. \n\n" +
  "Currently, TOO3's first category of contents, comics, is available through a partnership with a global webtoon platform that has 75 million users worldwide. We will continue to offer enjoyment by partnering with various genres of Digital Contents Platforms. \n\n" +
  "We hope you truly enjoy your time spent while earning lots of rewards at TOO3.Let's Enjoy and Earn. \n\n Thank you.";
const FAQ = () => {
  const listTab = [
    {
      id: 1,
      label: "Account Help",
    },
    {
      id: 2,
      label: "Webtoon Questions",
    },
    {
      id: 3,
      label: "Subscriptions & Coins",
    },
    {
      id: 4,
      label: "Etc",
    },
  ];
  return (
    <div className="container max-w-6xl1 mx-auto px-5 pb-[100px] mt-[30px] flex flex-col gap-[30px]">
      <h1 className="font-extrabold text-primary2">FAQ</h1>
      <CategoryTabs
        tabSelected={listTab[0].id}
        listTab={listTab}
        onTabChange={(tab) => console.log(tab)}
      />
      <AppAccordion
        list={[
          { id: 1, title: "Title", content: "Content" },
          { id: 2, title: "Title", content: text },
        ]}
      />
    </div>
  );
};

export default FAQ;
