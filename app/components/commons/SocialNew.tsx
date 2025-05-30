import cn from "classnames";
import Link from "next/link";
import { useCallback, useEffect } from "react";
import { LINK_TREE_CATEGORY } from "../../classes/LinkTree";
import { useAppSelector } from "../../hooks/common";
// import linkTreeApi from "../../services/query/endpoints/linkTree";
import { FacebookIconV2 } from "../icons/FacebookIconV2";
import InstagramAboutIcon from "../icons/InstagramAboutIcon";
import { LinkedinIconV2 } from "../icons/LinkedinIconV2";
import { SnsDiscordIcon } from "../icons/SnsDiscordIcon";
import { SnsMailIcon } from "../icons/SnsMailIcon";
import { SnsMediumIcon } from "../icons/SnsMediumIcon";
import { SnsTelegramIcon } from "../icons/SnsTelegramIcon";
import { TelegramIconV2 } from "../icons/TelegramIconV2";
import { TwitterIcon } from "../icons/TwitterIcon";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import classNames from "classnames";
import settingAPI from "@/app/services/query/endpoints/setting";
import { SettingGroup } from "@/app/classes/API-enum";

interface Props {
  customFill?: string;
  isFooter?: boolean;
}

const SocialNew = ({ customFill, isFooter }: Props) => {
  const { listSocialMedia } = useAppSelector((state) => state.linkTree);
  // const [getLinkTree] = linkTreeApi.useLazyGetLinkTreeQuery();
  const [getSettingLinkTree] = settingAPI.useLazyGetSettingUserQuery();
  const [isMobile] = useWindowResizeMobile(1024);

  const getIcon = useCallback(
    (category: LINK_TREE_CATEGORY) => {
      if (!category) return;
      switch (category) {
        case LINK_TREE_CATEGORY.TELEGRAM_CHANNEL:
          return <TelegramIconV2 className={cn("w-icon", customFill ? customFill : "")} />;
        case LINK_TREE_CATEGORY.TELEGRAM_CHAT:
          return (
            <SnsTelegramIcon
              className={cn("fill-icon w-[32px] mb-[-3px]", customFill ? customFill : "")}
            />
          );
        case LINK_TREE_CATEGORY.MEDIUM:
          return (
            <SnsMediumIcon className={cn("fill-icon w-[32px]", customFill ? customFill : "")} />
          );
        case LINK_TREE_CATEGORY.DISCORD_SERVER:
          return (
            <SnsDiscordIcon className={cn("fill-icon w-icon", customFill ? customFill : "")} />
          );
        case LINK_TREE_CATEGORY.TWITTER:
          return <TwitterIcon className={cn("fill-icon w-icon", customFill ? customFill : "")} />;
        case LINK_TREE_CATEGORY.FACEBOOK:
          return (
            <FacebookIconV2 className={cn("fill-icon w-icon", customFill ? customFill : "")} />
          );
        case LINK_TREE_CATEGORY.LINKEDIN:
          return (
            <LinkedinIconV2 className={cn("fill-icon w-icon", customFill ? customFill : "")} />
          );
        case LINK_TREE_CATEGORY.INSTAGRAM:
          return (
            <InstagramAboutIcon
              className={cn("fill-icon mt-[1px] w-icon", customFill ? customFill : "")}
            />
          );
        case LINK_TREE_CATEGORY.EMAIL:
          return <SnsMailIcon className={cn("fill-icon w-icon", customFill ? customFill : "")} />;
        default:
          return;
      }
    },
    [customFill],
  );

  useEffect(() => {
    // getLinkTree({});
    getSettingLinkTree(SettingGroup.LINK_TREE);
  }, [getSettingLinkTree]);

  return (
    <>
      {!isMobile ? (
        <div
          className={`flex flex-row items-center relative max-w-[460px] ${!isFooter ? "justify-center mx-auto gap-[15px] 3xl:gap-[30px]" : "mx-5 gap-[30px]"
            }`}
        >
          {listSocialMedia.map((item, index) => {
            if (item.categories2 === LINK_TREE_CATEGORY.YOUTUBE) return;
            return (
              <Link href={item.url} key={index}>
                <a
                  target="_blank"
                  className={classNames(
                    "block w-icon h-icon lg:h-full select-none cursor-pointer",
                    {
                      "!w-fit":
                        item.categories2 === LINK_TREE_CATEGORY.MEDIUM ||
                        item.categories2 === LINK_TREE_CATEGORY.FACEBOOK,
                    },
                  )}
                  style={{
                    width: index === 1 ? "32px" : "",
                  }}
                >
                  {getIcon(item.categories2)}
                </a>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-4 xs:gap-6">
          <div
            className={`flex flex-row items-center relative  max-w-[460px] ${!isFooter ? "justify-center gap-[21px] xs:gap-[35px] mx-auto" : "mx-5 gap-[30px]"
              }`}
          >
            {listSocialMedia.map((item, index) => {
              if (item.categories2 === LINK_TREE_CATEGORY.YOUTUBE || index > 4) return;
              return (
                <Link href={item.url} key={index}>
                  <a
                    target="_blank"
                    className={classNames(
                      "block w-icon h-icon lg:h-full select-none cursor-pointer",
                      {
                        "!w-fit": item.categories2 === LINK_TREE_CATEGORY.MEDIUM,
                      },
                    )}
                    style={{
                      width: index === 1 ? "32px" : "",
                    }}
                  >
                    {getIcon(item.categories2)}
                  </a>
                </Link>
              );
            })}
          </div>
          <div
            className={`flex flex-row items-center relative  max-w-[460px] ${!isFooter ? "justify-center gap-[21px] xs:gap-[35px] mx-auto" : "mx-5 gap-[30px]"
              }`}
          >
            {listSocialMedia.map((item, index) => {
              if (item.categories2 === LINK_TREE_CATEGORY.YOUTUBE || index <= 4) return;
              return (
                <Link href={item.url} key={index}>
                  <a
                    target="_blank"
                    className={classNames(
                      "block w-icon h-icon lg:h-full select-none cursor-pointer",
                      {
                        "!w-fit": item.categories2 === LINK_TREE_CATEGORY.MEDIUM,
                      },
                    )}
                    style={{
                      width: index === 1 ? "32px" : "",
                    }}
                  >
                    {getIcon(item.categories2)}
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default SocialNew;
