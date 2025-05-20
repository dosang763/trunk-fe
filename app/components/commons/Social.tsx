import React from "react";
import Link from "next/link";
import { FacebookIcon } from "../icons/FacebookIcon";
import { LinkedinIcon } from "../icons/LinkedinIcon";
import { MailIcon } from "../icons/MailIcon";
import { TalkIcon } from "../icons/TalkIcon";
import { TelegramIcon } from "../icons/TelegramIcon";
import { TwitterIcon } from "../icons/TwitterIcon";

const socialList = [
  {
    url: "https://twitter.com/SightnOfficial",
    icon: <TwitterIcon className="dark:fill-icon" />,
  },
  {
    url: "https://t.me/sightn_official",
    icon: <TelegramIcon className="dark:fill-icon" />,
  },
  {
    url: "https://facebook.com/OfficialSightn/",
    icon: <FacebookIcon className="dark:fill-icon" />,
  },
  {
    url: "https://open.kakao.com/o/gMJuyeKd",
    icon: <TalkIcon className="dark:fill-icon" />,
  },
  {
    url: "mailto:contact@sightn.io",
    icon: <MailIcon className="dark:fill-icon" />,
  },
  {
    url: "https://www.linkedin.com/company/sightn",
    icon: <LinkedinIcon className="dark:fill-icon" />,
  },
];

const Social = () => {
  return (
    <div className="flex flex-row items-center opacity-50">
      {socialList.map((item, index) => {
        return (
          <Link href={item.url} key={index}>
            <a
              target="_blank"
              className="block w-icon h-icon grow-0 shrink-0 select-none cursor-pointer mr-[10px]"
            >
              {item.icon}
            </a>
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
